import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const inventoryPath = resolve('docs/list_screen.md');
const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const basePort = await reservePort();
const baseUrl = `http://127.0.0.1:${basePort}`;
const server = startAngularServer(basePort);
let browser;
const violations = new Map();
const blockedRoutes = [];
const screenCount = new Set();
let totalRouteScans = 0;

try {
  await waitForServer(server, baseUrl);
  browser = await chromium.launch({
    headless: true,
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const inventoryRoutes = await readAuditRoutes(inventoryPath);
  for (const routeEntry of inventoryRoutes) screenCount.add(routeEntry.screenId);
  if (screenCount.size !== 83) {
    throw new Error(`Expected 83 screen IDs from ${inventoryPath}; found ${screenCount.size}.`);
  }
  const filters = new Set((process.env.A11Y_FILTER_IDS || '').split(',').map((value) => value.trim()).filter(Boolean));
  const knownScreenIds = new Set(inventoryRoutes.map((routeEntry) => routeEntry.screenId));
  const unknownFilters = [...filters].filter((screenId) => !knownScreenIds.has(screenId));
  if (unknownFilters.length) {
    throw new Error(`Unknown A11Y_FILTER_IDS: ${unknownFilters.join(', ')}. Expected IDs from ${inventoryPath}.`);
  }
  const routes = (filters.size
    ? inventoryRoutes.filter((routeEntry) => filters.has(routeEntry.screenId))
    : inventoryRoutes).filter((routeEntry) => !routeEntry.retired);
  if (filters.size && !routes.length) throw new Error('A11Y_FILTER_IDS matched no audit routes.');

  for (const routeEntry of routes) {
    const role = roleForRoute(routeEntry.path);
    const context = await browser.newContext({
      viewport: { width: 1365, height: 900 },
      reducedMotion: 'reduce',
    });
    if (role) {
      await context.addInitScript(({ roleName }) => {
        const roleKey = roleName.toLowerCase();
        localStorage.setItem(`study2work.${roleKey}.session.v1`, JSON.stringify({
          refreshToken: `local-a11y-${roleKey}-refresh`,
          sessionId: `local-a11y-${roleKey}-session`,
        }));
      }, { roleName: role });
    }
    await context.route('**/api/v1/**', async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname === '/api/v1/auth/refresh' && role) {
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(authEnvelope(role)) });
        return;
      }
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          success: false,
          businessCode: 'DESIGN_SERVICE_UNAVAILABLE',
          message: 'Không thể kết nối lúc này. Vui lòng thử lại.',
          data: null,
          meta: {},
          traceId: 'local-a11y-audit',
        }),
      });
    });

    const page = await context.newPage();
    const target = `${baseUrl}${routeEntry.path}`;
    let navigationError = null;
    try {
      await page.goto(target, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForFunction(() => document.body?.innerText.trim().length > 0, null, { timeout: 15000 });
      await page.waitForTimeout(100);
    } catch (error) {
      navigationError = error instanceof Error ? error.message : String(error);
    }

    const screenLocator = page.locator('[data-screen-id]').first();
    const rendered = await screenLocator.count() ? await screenLocator.getAttribute('data-screen-id') : null;
    const expected = normalizeScreenId(routeEntry.screenId);
    const actual = normalizeScreenId(rendered || '');
    const allowedAlias = ['GS-04', 'GS-05', 'GS-06'].includes(routeEntry.screenId) && actual === 'GS03';
    const currentPath = new URL(page.url()).pathname;
    const expectedPath = new URL(routeEntry.path, baseUrl).pathname;
    const bodyText = await page.locator('body').innerText().catch(() => '');
    if (
      navigationError
      || !bodyText.trim()
      || currentPath !== expectedPath
      || (rendered && actual !== expected && !allowedAlias)
    ) {
      blockedRoutes.push({
        screenId: routeEntry.screenId,
        path: routeEntry.path,
        currentUrl: page.url(),
        rendered,
        reason: navigationError || `Expected route/content was not rendered (path ${currentPath}, expected ${expectedPath}).`,
      });
    }

    if (process.env.A11Y_DEBUG_SELECTOR && (!process.env.A11Y_DEBUG_ID || routeEntry.screenId === process.env.A11Y_DEBUG_ID)) {
      const debugDetails = await page.evaluate((selector) => {
        const element = document.querySelector(selector);
        if (!element) return { selector, found: false };
        const chain = [];
        for (let current = element; current && chain.length < 5; current = current.parentElement) {
          const style = getComputedStyle(current);
          chain.push({
            tag: current.tagName,
            className: current.className?.toString?.() || '',
            color: style.color,
            backgroundColor: style.backgroundColor,
            backgroundImage: style.backgroundImage,
          });
        }
        const matchedRules = [];
        for (const sheet of document.styleSheets) {
          let rules;
          try { rules = sheet.cssRules; } catch { continue; }
          for (const rule of rules) {
            if (rule.selectorText && rule.style && rule.style.length) {
              try {
                if (element.parentElement.matches(rule.selectorText)) matchedRules.push(rule.cssText);
              } catch {
                // Ignore selector lists that the browser cannot match as a single selector.
              }
            }
          }
        }
        return { selector, found: true, chain, matchedRules };
      }, process.env.A11Y_DEBUG_SELECTOR);
      console.log(`Computed styles ${routeEntry.screenId} ${routeEntry.path}: ${JSON.stringify(debugDetails)}`);
    }

    const tokenValue = await page.evaluate(
      () => getComputedStyle(document.documentElement).getPropertyValue('--study-accent').trim(),
    ).catch(() => '');
    if (tokenValue.toLowerCase() !== '#2149c7') {
      blockedRoutes.push({
        screenId: routeEntry.screenId,
        path: routeEntry.path,
        currentUrl: page.url(),
        rendered,
        reason: `Canonical accent token was not loaded (value: ${tokenValue || 'empty'}).`,
      });
    }

    try {
      await page.addScriptTag({ path: axePath });
      const result = await page.evaluate(async () => window.axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
        },
      }));
      totalRouteScans += 1;
      for (const issue of result.violations) {
        const current = violations.get(issue.id) || {
          id: issue.id,
          impact: issue.impact,
          description: issue.help,
          helpUrl: issue.helpUrl,
          nodes: 0,
          routes: [],
          selectors: [],
          examples: [],
        };
        current.nodes += issue.nodes.length;
        if (current.routes.length < 8) current.routes.push(`${routeEntry.screenId} ${routeEntry.path}`);
        for (const node of issue.nodes.slice(0, 3)) {
          if (current.selectors.length < 8 && !current.selectors.includes(node.target.join(' '))) {
            current.selectors.push(node.target.join(' '));
          }
          if (current.examples.length < 4) {
            current.examples.push({
              target: node.target,
              html: node.html.slice(0, 500),
              summary: node.failureSummary,
            });
          }
        }
        violations.set(issue.id, current);
      }
    } catch (error) {
      blockedRoutes.push({
        screenId: routeEntry.screenId,
        path: routeEntry.path,
        currentUrl: page.url(),
        rendered,
        reason: `axe could not scan the route: ${error instanceof Error ? error.message : String(error)}`,
      });
    }

    if (routeEntry.captureName) {
      await page.screenshot({ path: join(tmpdir(), routeEntry.captureName), fullPage: true });
    }
    await inspectResponsiveAndKeyboard(page, routeEntry, blockedRoutes);
    if (routeEntry.manualSample) {
      await page.screenshot({ path: join(tmpdir(), routeEntry.captureName.replace('.png', '-320.png')), fullPage: true });
    }

    console.log(`Scanned ${routeEntry.screenId} ${routeEntry.path}`);
    await context.close();
  }

  console.log(`\nAutomated accessibility route scans: ${totalRouteScans}/${routes.length}`);
  console.log(`Current screen IDs in inventory: ${screenCount.size}/83`);
  console.log('\nAxe violations (unique rule summary):');
  console.log(JSON.stringify([...violations.values()], null, 2));
  console.log('\nRoute or responsive blockers:');
  console.log(JSON.stringify(blockedRoutes, null, 2));
  console.log(`\nRepresentative screenshots: ${tmpdir()}/study-web-*.png`);

  if (violations.size || blockedRoutes.length || totalRouteScans !== routes.length) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
  await new Promise((resolvePromise) => {
    if (server.exitCode !== null) return resolvePromise();
    const timeout = setTimeout(() => {
      server.kill('SIGKILL');
      resolvePromise();
    }, 3000);
    server.once('exit', () => {
      clearTimeout(timeout);
      resolvePromise();
    });
  });
}

async function readAuditRoutes(path) {
  const inventory = await readFile(path, 'utf8');
  const rows = [];
  for (const line of inventory.split(/\r?\n/)) {
    if (!/^\|\s*\d{2}\s*\|/.test(line)) continue;
    const cells = line.split('|').map((cell) => cell.trim());
    const screenId = cells[2].match(/\*\*([A-Z]{2}-\d{2})\*\*/)?.[1];
    if (!screenId) continue;
    const routeCell = cells[3].replaceAll('`', '').split(/\s+\(/)[0];
    const retired = /removed from current route graph/i.test(routeCell);
    const paths = routeCell.split(/\s+hoặc\s+/i).map(normalizePath);
    for (const path of paths) rows.push({ screenId, path: resolveParams(path), retired });
  }

  rows.push(
    { screenId: 'GS-01', path: '/student/discovery', captureName: 'study-web-student.png', manualSample: true },
    { screenId: 'GS-02', path: '/student/discovery/search?q=accessibility' },
    { screenId: 'GS-03', path: '/student/discovery/1?tab=curriculum' },
    { screenId: 'GS-05', path: '/student/discovery/1?tab=reviews' },
    { screenId: 'GS-06', path: '/student/discovery/1?tab=resources' },
  );

  for (const row of rows) {
    if (row.screenId === 'SH-01') {
      row.captureName = 'study-web-shared.png';
      row.manualSample = true;
    } else if (row.screenId === 'GS-01' && row.path === '/courses') {
      row.captureName = 'study-web-guest.png';
      row.manualSample = true;
    } else if (row.screenId === 'ME-01') {
      row.captureName = 'study-web-mentor.png';
      row.manualSample = true;
    } else if (row.screenId === 'AD-01') {
      row.captureName = 'study-web-admin.png';
      row.manualSample = true;
    } else if (row.screenId === 'ST-20') {
      row.captureName = 'study-web-progress.png';
      row.manualSample = true;
    }
  }
  return rows;
}

function normalizePath(value) {
  return value.trim().replace(/\?$/, '');
}

function resolveParams(value) {
  return value
    .replace(/:([A-Za-z][A-Za-z0-9]*)\?(?=\/|$)/g, ':$1')
    .replace(/:operationId/g, '00000000-0000-4000-8000-000000000001')
    .replace(/:[A-Za-z][A-Za-z0-9]*/g, '1');
}

function roleForRoute(path) {
  if (path === '/student' || path.startsWith('/student/')) return 'STUDENT';
  if (path === '/mentor' || path.startsWith('/mentor/')) return 'MENTOR';
  if (path === '/admin' || path.startsWith('/admin/')) return 'ADMIN';
  return null;
}

function normalizeScreenId(value) {
  return value.toUpperCase().replaceAll('-', '');
}

function authEnvelope(role) {
  const name = role[0] + role.slice(1).toLowerCase();
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Local audit session restored.',
    data: {
      full_name: `${name} Audit`,
      email: `${role.toLowerCase()}@example.test`,
      role,
      access_token: `local-a11y-${role.toLowerCase()}-access`,
      refresh_token: `local-a11y-${role.toLowerCase()}-refresh-rotated`,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_expires_in: 7200,
    },
    meta: {},
    traceId: 'local-a11y-audit',
  };
}

async function inspectResponsiveAndKeyboard(page, routeEntry, blockers) {
  const keyboardable = await page.evaluate(() => [...document.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )].some((element) => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0;
  }));
  if (!keyboardable) {
    blockers.push({ screenId: routeEntry.screenId, path: routeEntry.path, reason: 'No visible keyboard-focusable control was found.' });
  }

  let focusState = null;
  for (let index = 0; index < 8; index += 1) {
    await page.keyboard.press('Tab');
    focusState = await page.evaluate(() => {
    const active = document.activeElement;
    const style = active ? getComputedStyle(active) : null;
    let focusIndicator = false;
    let focusIndicatorElement = null;
    for (let current = active, depth = 0; current && depth < 4; current = current.parentElement, depth += 1) {
      if (!current.matches(':focus-visible, :focus-within')) continue;
      const currentStyle = getComputedStyle(current);
      if (currentStyle.outlineStyle !== 'none' && currentStyle.outlineWidth !== '0px') {
        focusIndicator = true;
        focusIndicatorElement = current.tagName.toLowerCase();
        break;
      }
    }
    return {
      tag: active?.tagName || null,
      outlineStyle: style?.outlineStyle || null,
      outlineWidth: style?.outlineWidth || null,
      outlineColor: style?.outlineColor || null,
      focusIndicator,
      focusIndicatorElement,
      viewportWidth: window.innerWidth,
      pageWidth: document.documentElement.scrollWidth,
    };
    });
    if (focusState.focusIndicator) break;
  }
  if (!focusState.tag || !focusState.focusIndicator) {
    blockers.push({ screenId: routeEntry.screenId, path: routeEntry.path, reason: `Keyboard focus was not visibly indicated: ${JSON.stringify(focusState)}` });
  }

  await page.setViewportSize({ width: 640, height: 800 });
  await page.waitForTimeout(100);
  const mediumReflow = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    pageWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
  }));
  if (mediumReflow.pageWidth > mediumReflow.viewportWidth) {
    blockers.push({ screenId: routeEntry.screenId, path: routeEntry.path, reason: `640px viewport has horizontal page overflow: ${JSON.stringify(mediumReflow)}` });
  }

  await page.setViewportSize({ width: 320, height: 800 });
  await page.waitForTimeout(100);
  const reflow = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    pageWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
  }));
  if (reflow.pageWidth > reflow.viewportWidth) {
    blockers.push({ screenId: routeEntry.screenId, path: routeEntry.path, reason: `320px viewport has horizontal page overflow: ${JSON.stringify(reflow)}` });
  }
}

async function reservePort() {
  const probe = createServer();
  await new Promise((resolvePromise, rejectPromise) => {
    probe.once('error', rejectPromise);
    probe.listen(0, '127.0.0.1', resolvePromise);
  });
  const address = probe.address();
  const port = typeof address === 'object' && address ? address.port : null;
  await new Promise((resolvePromise) => probe.close(resolvePromise));
  if (!port) throw new Error('Could not reserve a local Study Web audit port.');
  return port;
}

function startAngularServer(port) {
  const angularCli = resolve('node_modules/@angular/cli/bin/ng.js');
  return spawn(process.execPath, [angularCli, 'serve', '--host', '127.0.0.1', '--port', String(port), '--no-open'], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

async function waitForServer(child, url) {
  let output = '';
  child.stdout.on('data', (chunk) => { output = `${output}${chunk}`.slice(-4000); });
  child.stderr.on('data', (chunk) => { output = `${output}${chunk}`.slice(-4000); });
  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`Study Web dev server exited early.\n${output}`);
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Wait for Angular's local development server to bind its port.
    }
    await delay(1000);
  }
  throw new Error(`Study Web dev server did not become ready.\n${output}`);
}
