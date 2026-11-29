# What is PYP?

**PYP** (long name **ProtectYourePHP**) protects PHP applications you sell or distribute:

1. The **encoder** encrypts your PHP files (and optionally templates, XML, ...).
2. A small **loader** ships with the encoded files and decrypts them at runtime.
3. Your **license URL** decides whether an installation may run, and hands out part of the
   decryption key. It answers in a fixed, signed JSON format.

```
 your machine                        customer's server                     your license server
┌──────────────┐  dist/  ┌───────────────────────────────┐  POST JSON  ┌────────────────────┐
│ pyp encode   │ ──────► │ encoded files + pyp/ loader   │ ──────────► │ /api/v1/license    │
│ (+ project   │         │  no license? → activate.php   │ ◄────────── │ signed answer +    │
│   secrets)   │         │  licensed?   → code runs      │  key share  │ sealed key share   │
└──────────────┘         └───────────────────────────────┘             └────────────────────┘
```

## Components

| Component | Repository | PHP |
|---|---|---|
| Encoder, CLI, loader, reference endpoint | [ProtectYourePHP/pyp-encoder](https://github.com/ProtectYourePHP/pyp-encoder) | encoder 8.1 - 8.5, loader 7.4 - 8.5 |
| Demo license server with admin UI | [ProtectYourePHP/pyp-license-server](https://github.com/ProtectYourePHP/pyp-license-server) | 8.1 - 8.5 |
| Native extension `pyp` (optional) | [ProtectYourePHP/pyp-ext](https://github.com/ProtectYourePHP/pyp-ext) | 8.1 - 8.5 |
| Desktop app (Windows) | [ProtectYourePHP/pyp-desktop](https://github.com/ProtectYourePHP/pyp-desktop) | bundles the encoder, needs PHP 8.1+ |
| This documentation | [ProtectYourePHP/docs](https://github.com/ProtectYourePHP/docs) | |

## Compared with ionCube

| ionCube | PYP |
|---|---|
| Encrypted code | XChaCha20-Poly1305 per file, authenticated header |
| Dynamic keys | key share issued by your license URL at runtime |
| External keys | key stored only on the target server (file or environment variable) |
| Obfuscation | comments stripped, local variables renamed |
| Non-PHP files | `--data-ext=xml,tpl,...` |
| Custom messages | per error type, or per license from the server |
| Expiry / domain / IP / MAC restrictions | yes, enforced by server and loader |
| Online licensing portal | demo license server with admin UI, or your own |
| Unlimited encoding | yes - no limits, no account |
| Bytecode compilation | **not yet** - see [Security model](./security) |

::: warning Honest limitation
The loader is plain PHP. Decrypted source exists in memory while PHP compiles it, so the owner of
a licensed server could patch the loader and extract it. PYP stops your code from running where it
is not licensed; it does not (yet) hide it from the licensed server's owner. The native extension
is the path to close this gap.
:::
