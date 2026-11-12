# File format

## Encoded PHP file

```text
<?php if(!class_exists('Pyp\Loader',false)){ ... require_once __DIR__.'/../pyp/pyp-loader.php';}
return include \Pyp\Loader::open(__FILE__);
__halt_compiler();<container>
```

The stub loads the loader and includes the decrypted code in the caller's scope, so `return`
values, variables of templates and `declare(strict_types=1)` behave like in the original file.
A shebang line of the original is kept in front of the stub.

## Encrypted data file

Just the container.

## Container

```text
"PYP1" | u32 headerLength | header (JSON) | ciphertext | u32 containerLength
```

All integers are big endian. The trailing length lets the loader find the container at the end
of a file regardless of the stub in front of it.

### Header

```json
{
  "v": 1,
  "project": "prj_0123456789ab",
  "file": "16 hex chars, random per file",
  "kind": "php | data",
  "salt": "base64, 32 bytes",
  "nonce": "base64, 24 bytes",
  "layers": {
    "embedded": "base64, 32 bytes",
    "external": { "type": "file | env", "ref": "/etc/app/pyp.key" },
    "server": { "url": "https://...", "pk": "base64 Ed25519 public key", "license": null }
  },
  "messages": { "expired": "..." },
  "grace": 0
}
```

The header is plain JSON but authenticated: it is the AEAD's associated data, so changing any
byte makes decryption fail.

### Keys

```text
external = SHA-256(trim(external secret))                         (if used)
share    = HMAC-SHA256(key = project secret, "pyp-share-v1")       (if --server; from the license server)
ikm      = len‖embedded ‖ len‖external ‖ len‖share                 (u32 length prefixes, empty parts allowed)
fileKey  = HKDF-SHA256(ikm, length 32, info = "pyp1|" + file, salt = salt)
plain    = XChaCha20-Poly1305-IETF-decrypt(ciphertext, aad = raw header bytes, nonce, fileKey)
```
