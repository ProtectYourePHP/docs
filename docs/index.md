---
layout: home

hero:
  name: PYP
  text: ProtectYourePHP
  tagline: Open source PHP encoder and licensing system - an alternative to ionCube.
  image:
    src: /logo.svg
    alt: PYP
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: What is PYP?
      link: /guide/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/ProtectYourePHP/ProtectYourePHP

features:
  - title: Encrypted code
    details: Every file gets its own XChaCha20-Poly1305 key. Tampered files refuse to run.
  - title: Dynamic keys
    details: Part of each key is issued at runtime by your license URL - no valid license, no decryption.
  - title: Licenses that fit your business
    details: Expiry dates, domain, IP and MAC binding, trials, subscriptions, revocation.
  - title: Activation page included
    details: Unlicensed visitors are redirected to a page where the customer enters the key.
  - title: Runs everywhere
    details: The loader is a single PHP file for PHP 7.4 - 8.5. An optional native extension adds more.
  - title: Your own license server
    details: Signed JSON protocol. Use the demo server with admin UI or implement it in any language.
---
