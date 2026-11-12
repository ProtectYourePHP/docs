# Security model

## What PYP guarantees

* **Confidentiality at rest and in transit.** Encoded files are encrypted with
  XChaCha20-Poly1305; each file has its own key. Without the server share (and the external key,
  if used) the files cannot be decrypted - copying them to another server does not help.
* **Integrity.** The header is authenticated together with the code. A modified file refuses to run.
* **Authentic license answers.** Answers are Ed25519-signed with the project key and bound to a
  per-request nonce; replayed or forged answers are rejected. The key share is sealed to an
  ephemeral key of that request.
* **Tamper-proof cache.** The loader caches the complete signed answer. Editing the cache cannot
  extend the cache time or remove restrictions.
* **No source extraction through the loader's API.** Decrypted PHP is only handed to
  `include`/`require`. `file_get_contents('pyp://...')`, `highlight_file()`, `show_source()`,
  `php_strip_whitespace()`, `SplFileObject` and calling `Loader::open()` from another file are refused.
* **No activation loopholes** - see [Activation page](./activation).

## What it does not guarantee (yet)

* **The licensed server's owner can extract the code.** The loader is PHP; someone who controls
  the server can modify it to print the decrypted source. This is inherent to any pure PHP loader.
  The native extension's compile hook ([roadmap](./extension#roadmap)) addresses it.
* **Client-reported host data.** Domain, IP and MAC come from the customer's server. They prevent
  accidental and casual misuse, not a deliberately modified loader.
* **Obfuscation is light.** Local variables are renamed; class, method and property names remain.

## Recommendations

* Always use `--server` with an `https://` license URL; add `--external-key` for high-value code.
* Encode entry points too - unencoded files run without a license.
* Keep `pyp.project.json` and the license server's data (database **and** app key) private and backed up.
* Choose the cache time per license: short for fast revocation, longer for resilience.
* Run the license server behind TLS; enable the rate limit (on by default).

## Reporting vulnerabilities

Please report security issues privately via GitHub security advisories of the
[main repository](https://github.com/ProtectYourePHP/ProtectYourePHP/security/advisories/new).
