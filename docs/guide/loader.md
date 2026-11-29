# Deploying the loader

The loader is a single file, `pyp/pyp-loader.php`, that every encoded file requires automatically.
Customers do not have to install anything.

```
dist/
├── index.php            encoded
├── src/...              encoded
└── pyp/
    ├── pyp-loader.php   the loader
    ├── activate.php     activation page (the only file meant to be requested directly)
    ├── pyp-config.php   public settings written by the encoder (no secrets)
    ├── license.php      created on activation, returns 404 when requested
    └── .htaccess        Apache: deny everything except activate.php
```

## Requirements on the customer's server

* PHP 7.4 - 8.5 with `sodium` (bundled with PHP)
* outgoing HTTPS to your license URL (`curl` recommended, streams work too)
* `pyp/` writable by PHP if customers activate through the web page
  (otherwise they set `PYP_LICENSE`)

## Providing the license key

The loader looks in this order:

1. `\Pyp\Loader::configure(['license' => 'PYP-...'])`
2. environment variable `PYP_LICENSE`
3. license file (`pyp/license.php`, written by the activation page; `PYP_LICENSE_FILE` to move it)
4. key baked in with `encode --license=...`

## Optional configuration

Call before the first encoded file is loaded (for example in an unencoded bootstrap file),
or use the environment variables:

```php
\Pyp\Loader::configure([
    'license'        => 'PYP-...',              // PYP_LICENSE
    'license_file'   => '/etc/app/license.php', // PYP_LICENSE_FILE
    'domain'         => 'shop.example.com',     // PYP_DOMAIN - recommended behind proxies and for CLI
    'ip'             => '203.0.113.5',          // PYP_IP
    'cache_dir'      => '/var/cache/pyp',       // PYP_CACHE_DIR
    'activation_url' => '/pyp/activate.php',
    'allow_change'   => false,
    'activation_token' => '...',                // PYP_ACTIVATION_TOKEN - min. 12 characters
    'throw'          => true,                   // throw \Pyp\LicenseException instead of exiting
    'on_error'       => fn (string $type, string $message) => error_log("PYP: $type"),
]);
```

See [Loader API & settings](../reference/loader) for every option.

## Caching and offline behaviour

* A successful license check is cached (signed) for the license's cache time (`ttl`, default 1 h).
* If the license server is down, a cached grant keeps working for `ttl` + `--grace` seconds.
* Refusals are cached for 60 s and network errors for 30 s, so an unlicensed site does not flood
  your server.

## Performance

Encoded code is decrypted once per request and compiled by PHP. OPcache does not cache code loaded
through the loader's stream wrapper. For most applications this costs a few milliseconds; the
native extension's planned compile hook will remove it.
