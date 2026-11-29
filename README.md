# PYP documentation

Documentation of **PYP (ProtectYourePHP)**, the open source PHP encoder and licensing system.
Built with [VitePress](https://vitepress.dev).

```bash
npm ci
npm run dev       # http://localhost:5173/docs/
npm run build     # static site in docs/.vitepress/dist
```

Pages are plain Markdown in [`docs/`](docs) and readable directly on GitHub:

* Guide: [introduction](docs/guide/introduction.md), [getting started](docs/guide/getting-started.md),
  [encoding](docs/guide/encoding.md), [loader](docs/guide/loader.md), [licensing](docs/guide/licensing.md),
  [activation page](docs/guide/activation.md), [license server](docs/guide/license-server.md),
  [extension](docs/guide/extension.md), [security](docs/guide/security.md)
* Reference: [CLI](docs/reference/cli.md), [loader API](docs/reference/loader.md),
  [license protocol](docs/reference/protocol.md), [file format](docs/reference/file-format.md)

## Publishing

`.github/workflows/docs.yml` builds the site on every push and deploys it to GitHub Pages
(`https://protectyourephp.github.io/docs/`) once the repository is public and Pages is set to
"GitHub Actions" in the repository settings.

## Related repositories

* [ProtectYourePHP](https://github.com/ProtectYourePHP/ProtectYourePHP) - overview of the system
* [pyp-encoder](https://github.com/ProtectYourePHP/pyp-encoder) - encoder, loader, CLI
* [pyp-license-server](https://github.com/ProtectYourePHP/pyp-license-server) - demo license server
* [pyp-ext](https://github.com/ProtectYourePHP/pyp-ext) - native extension
