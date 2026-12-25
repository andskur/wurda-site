import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import plainLetters from './tools/plain-letters.mjs';

const cmd = (name) => ({ label: name, slug: `cli/${name.replace(' ', '-')}` });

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
        { label: 'Start here', items: [{ label: 'Welcome', slug: 'index' }, 'start/install', 'start/data', 'start/first-steps', 'start/labels'] },
        {
          label: 'Command line',
          items: [
            { label: 'Overview', slug: 'cli' },
            { label: 'Look up words', items: ['search', 'entry', 'forms', 'analyse', 'compare'].map(cmd) },
            { label: 'Runes and inscriptions', items: ['write', 'read', 'translit', 'attests', 'inscription'].map(cmd) },
            { label: 'Names and verse', items: ['name', 'alliterate', 'rhyme', 'metre'].map(cmd) },
            { label: 'Setup and information', items: ['info', 'scripts', 'profiles', 'data install'].map(cmd) },
            { label: 'JSON output', slug: 'cli/json' },
            { label: 'Exit codes and errors', slug: 'cli/errors' },
            { label: 'Build your own packs', slug: 'cli/authoring' },
          ],
        },
        { label: 'In your own program', items: ['code/overview', 'code/rust', 'code/browser', 'code/swift', 'code/limits'] },
        { label: 'Names and verse', items: ['guides/names', 'guides/metre'] },
        { label: 'About Wurda', items: ['about/architecture', 'about/licences'] },
      ],
    }),
  ],
});
