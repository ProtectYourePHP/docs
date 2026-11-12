import { defineConfig } from 'vitepress'

// Served from GitHub Pages under /docs/ (repository ProtectYourePHP/docs).
// Set DOCS_BASE=/ when hosting on a custom domain.
export default defineConfig({
  title: 'PYP',
  titleTemplate: ':title · PYP (ProtectYourePHP)',
  description: 'Open source PHP encoder and licensing system - an alternative to ionCube',
  base: process.env.DOCS_BASE ?? '/docs/',
  lang: 'en',
  cleanUrls: true,
  lastUpdated: true,
  head: [['meta', { name: 'theme-color', content: '#2652d9' }]],
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'PYP' },
    siteTitle: 'PYP',
    nav: [
      { text: 'Guide', link: '/guide/introduction', activeMatch: '/guide/' },
      { text: 'Reference', link: '/reference/cli', activeMatch: '/reference/' },
      { text: 'License server', link: '/guide/license-server' },
      { text: 'FAQ', link: '/faq' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'What is PYP?', link: '/guide/introduction' },
            { text: 'Getting started', link: '/guide/getting-started' },
          ],
        },
        {
          text: 'Protecting code',
          items: [
            { text: 'Encoding', link: '/guide/encoding' },
            { text: 'Deploying the loader', link: '/guide/loader' },
            { text: 'Non-PHP files', link: '/guide/data-files' },
          ],
        },
        {
          text: 'Licensing',
          items: [
            { text: 'Licenses & restrictions', link: '/guide/licensing' },
            { text: 'Activation page', link: '/guide/activation' },
            { text: 'License server', link: '/guide/license-server' },
          ],
        },
        {
          text: 'More',
          items: [
            { text: 'Native extension', link: '/guide/extension' },
            { text: 'Security model', link: '/guide/security' },
          ],
        },
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [
            { text: 'CLI', link: '/reference/cli' },
            { text: 'Loader API & settings', link: '/reference/loader' },
            { text: 'License protocol', link: '/reference/protocol' },
            { text: 'File format', link: '/reference/file-format' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/ProtectYourePHP/ProtectYourePHP' }],
    editLink: {
      pattern: 'https://github.com/ProtectYourePHP/docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
    search: { provider: 'local' },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'PYP (ProtectYourePHP) contributors',
    },
  },
})
