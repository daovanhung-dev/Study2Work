import { describe, expect, it } from 'vitest';

import { SowiMarkdownPipe } from './sowi-markdown.pipe';

describe('SowiMarkdownPipe', () => {
  const pipe = new SowiMarkdownPipe();

  it('renders emphasis, heading sizes, lists, quotes, links, tables and code', async () => {
    const html = await pipe.transform([
      '# VIỆT NAM',
      '',
      '**in đậm** và *in nghiêng* cùng ~~gạch ngang~~',
      '',
      '- mục thứ nhất',
      '- mục thứ hai',
      '',
      '> Một lời trích dẫn.',
      '',
      '[Tài liệu](https://example.com)',
      '',
      '| Tên | Giá trị |',
      '| --- | --- |',
      '| Sowi | `học` |',
      '',
      '```ts',
      'const tên = "Sowi";',
      '```',
    ].join('\n'));

    expect(html).toContain('<h1>VIỆT NAM</h1>');
    expect(html).toContain('<strong>in đậm</strong>');
    expect(html).toContain('<em>in nghiêng</em>');
    expect(html).toContain('<del>gạch ngang</del>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<blockquote>');
    expect(html).toContain('<a href="https://example.com">Tài liệu</a>');
    expect(html).toContain('<table>');
    expect(html).toContain('<code>học</code>');
    expect(html).toContain('<pre><code class="language-ts">');
    expect(html).toContain('const tên = &quot;Sowi&quot;;');
  });

  it('renders a single newline as a line break and handles empty input', async () => {
    expect(await pipe.transform('Dòng một\nDòng hai')).toContain('Dòng một<br>Dòng hai');
    expect(await pipe.transform('')).toBe('');
    expect(await pipe.transform(null)).toBe('');
  });
});
