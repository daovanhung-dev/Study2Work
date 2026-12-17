import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sowiMarkdown',
  standalone: true,
  pure: true,
})
export class SowiMarkdownPipe implements PipeTransform {
  async transform(markdown: string | null | undefined): Promise<string> {
    if (!markdown) return '';

    const { marked } = await import('marked');
    const html = marked.parse(markdown, {
      async: false,
      breaks: true,
      gfm: true,
    });

    return typeof html === 'string' ? html : '';
  }
}
