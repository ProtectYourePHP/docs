# FAQ

### Is PYP a drop-in replacement for ionCube?

It covers the same use cases (encryption, license restrictions, licensing portal) with a
different design: no proprietary loader to install, a single PHP file instead, and your own
license server. The big difference today is that PYP does not compile to bytecode - see the
[security model](./guide/security).

### Do my customers need to install anything?

No. The loader is shipped inside `dist/pyp/`. The native extension is optional.

### Which PHP versions are supported?

Encoder: PHP 8.1 - 8.5 (understands PHP 8.4 syntax). Loader: PHP 7.4 - 8.5. Encoded code is
kept as source, so it runs on any PHP version that can run your original code - there is no
"encoded for 8.x" lock-in.

### What happens when my license server is down?

Installations with a cached grant keep running for the license's cache time (`ttl`) plus the
`--grace` you set when encoding. New installations cannot be activated until it is back.

### Does it slow my application down?

Decryption is fast (libsodium). The main cost is that OPcache does not cache code loaded through
the loader. The planned native compile hook removes that.

### Can I use my own license server / shop integration?

Yes. Implement `POST` + the signed JSON answer described in the [protocol](./reference/protocol),
in any language. The [demo server](./guide/license-server) is a good starting point.

### A customer moved to a new domain.

Edit the license's domains (demo server UI, or a new license with the CLI). The change applies
after the installation's cached grant expires.

### Can I lock a build to one customer?

Yes: `encode --license=PYP-...` bakes the key into that build, optionally combined with an external
key that only exists on the customer's server.
