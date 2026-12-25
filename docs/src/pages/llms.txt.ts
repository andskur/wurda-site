import { getCollection } from 'astro:content';

// One plain text file with every page, for AI tools and offline reading.
export async function GET() {
  const pages = (await getCollection('docs')).sort((a, b) => a.id.localeCompare(b.id));
  const text = pages.map((p) => {
    const path = p.id === 'index' ? '' : `${p.id}/`;
    const body = (p.body ?? '').replace(/^```console.*$/gm, '```console').replace(/\]\(\//g, '](https://wurda.net/');
    return `# ${p.data.title}\n\nhttps://wurda.net/docs/${path}\n\n${body.trim()}\n`;
  });
  return new Response(text.join('\n---\n\n'));
}
