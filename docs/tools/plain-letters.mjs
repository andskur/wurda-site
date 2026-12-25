import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const PLAIN = { þ: 'th', ð: 'd', æ: 'ae', ø: 'o', œ: 'oe' };
const fold = (word) =>
  word.replace(/[þðæøœ]/g, (c) => PLAIN[c]).normalize('NFD').replace(/\p{M}/gu, '');

/**
 * Lets the search find old words that are typed with plain letters, such as
 * "adalhending" for aðalhending. The search ignores accents by itself, but not
 * þ, ð or æ, so those words are added to the index in their plain form.
 * It has to come before Starlight, which builds the index.
 */
export default function plainLetters() {
  return {
    name: 'plain-letters',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for (const file of await readdir(dir, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const path = join(dir.pathname, file);
          const html = await readFile(path, 'utf8');
          const text = html.replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>/g, ' ').toLowerCase();
          const words = new Set((text.match(/[\p{L}\p{M}]+/gu) ?? []).filter((w) => /[þðæøœ]/.test(w)).map(fold));
          if (!words.size) continue;
          const attrs = `data-plain="${[...words].join(' ')}" data-pagefind-index-attrs="data-plain"`;
          await writeFile(path, html.replace('<h1 ', `<h1 ${attrs} `));
        }
      },
    },
  };
}
