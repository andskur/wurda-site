import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import plainLetters from './tools/plain-letters.mjs';

const cmd = (name) => ({ label: name, slug: `cli/${name.replace(' ', '-')}` });
const call = (name) => ({ label: name.replace('-', ' '), slug: `reference/${name}` });

export default defineConfig({
  site: 'https://wurda.net',
  base: '/docs',
  trailingSlash: 'always',
  integrations: [
    plainLetters(),
    starlight({
      title: 'Wurda docs',
      description: 'How to install and use Wurda: the command line, the Rust, browser and Swift libraries, and the data.',
      favicon: 'https://wurda.net/favicon.svg',
      disable404Route: true,
      customCss: ['./src/styles/wurda.css'],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
      },
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://wurda.net/og.jpg' } },
        { tag: 'link', attrs: { rel: 'preload', href: '/fonts/NotoSansRunic-Regular.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
      ],
      expressiveCode: { styleOverrides: { borderRadius: '10px', borderWidth: '1px' }, themes: ['vitesse-dark', 'vitesse-light'], defaultProps: { frame: 'none' } },
      sidebar: [
        { label: 'Start here', items: [{ label: 'Welcome', slug: 'index' }, 'start/install', 'start/data', 'start/first-steps', 'start/languages', 'start/labels', 'start/whats-new'] },
        { label: 'Web app', items: [{ label: 'Overview', slug: 'web' }, 'web/search', 'web/word', 'web/browse', 'web/inscriptions', 'web/runes', 'web/names', 'web/verse', 'web/metre', 'web/compare', 'web/draft', 'web/saved', 'web/tabs', 'web/links'] },
        {
          label: 'Command line',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'cli' },
            { label: 'Look up words', items: ['search', 'entry', 'forms', 'analyse', 'compare'].map(cmd) },
            { label: 'Runes and inscriptions', items: ['write', 'read', 'translit', 'attests', 'inscription'].map(cmd) },
            { label: 'Rune names and poems', items: ['rune', 'poem', 'kennings'].map(cmd) },
            { label: 'Names and verse', items: ['name', 'alliterate', 'rhyme', 'metre'].map(cmd) },
            { label: 'Setup and information', items: ['info', 'scripts', 'profiles', 'data install'].map(cmd) },
            { label: 'JSON output', slug: 'cli/json' },
            { label: 'Exit codes and errors', slug: 'cli/errors' },
            { label: 'Build your own packs', slug: 'cli/authoring' },
          ],
        },
        { label: 'The engine', collapsed: true, items: ['engine/overview', { label: 'Writing and reading runes', items: ['engine/writing', 'engine/reading', 'engine/runes', 'engine/spelling-rules'] }, { label: 'Word forms', items: ['engine/forms', 'engine/nouns', 'engine/adjectives', 'engine/verbs'] }, { label: 'Dictionary and evidence', items: ['engine/dictionary', 'engine/search', 'engine/inscriptions'] }, { label: 'Names and verse', items: ['guides/names', 'engine/names', 'guides/metre', 'engine/metre', 'engine/sound-matching'] }, { label: 'Data, rules and speed', items: ['engine/packs', 'engine/rule-files', 'engine/speed'] }] },
        { label: 'In your own program', collapsed: true, items: ['code/overview', 'code/rust', 'code/browser', 'code/swift', 'code/limits'] },
        {
          label: 'Call reference',
          collapsed: true,
          items: [
            { label: 'All calls', slug: 'reference' },
            { label: 'Dictionary', items: ['search', 'entry', 'paradigm', 'analyse', 'etymology', 'descendants', 'compare'].map(call) },
            { label: 'Runes', items: ['write', 'read', 'transliterate', 'scripts', 'pairings', 'profiles'].map(call) },
            { label: 'Inscriptions', items: ['attestations', 'inscription', 'inscriptions'].map(call) },
            { label: 'Names and verse', items: ['build-name', 'name-elements', 'alliterate', 'rhyme', 'metre', 'metres'].map(call) },
            { label: 'Versions and checks', items: ['info', 'language-names', 'verify'].map(call) },
            'reference/types',
          ],
        },
        { label: 'About Wurda', collapsed: true, items: ['about/architecture', 'about/licences'] },
      ],
    }),
  ],
});
