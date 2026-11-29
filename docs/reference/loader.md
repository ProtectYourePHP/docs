# Loader API & settings

All classes live in `pyp/pyp-loader.php` (namespace `Pyp`).

## `Loader::configure(array $config): void`

| Key | Environment | Default | |
|---|---|---|---|
| `license` | `PYP_LICENSE` | license file | license key |
| `license_file` | `PYP_LICENSE_FILE` | `pyp/license.php` | where the activation page stores the key |
| `domain` | `PYP_DOMAIN` | `SERVER_NAME`, `HTTP_HOST`, hostname | domain reported to the license server |
| `ip` | `PYP_IP` | `SERVER_ADDR`, resolved hostname | IP reported to the license server |
| `path` | `PYP_PATH` | directory containing `pyp/` | installation path reported to the license server |
| `cache_dir` | `PYP_CACHE_DIR` | system temp dir, per user | cache for signed grants |
| `activation_url` | | derived from `DOCUMENT_ROOT` | URL of `activate.php` |
| `allow_change` | | `false` (or `--allow-change`) | allow replacing an active license (requires the activation token) |
| `activation_token` | `PYP_ACTIVATION_TOKEN` | | at least 12 characters; if set, every activation on `activate.php` requires it. Replacing an active license, or one that only fails because the license server is unreachable, always requires it |
| `throw` | | `false` | throw `LicenseException` instead of printing and exiting |
| `on_error` | | | `callable(string $type, string $message)` called before handling an error |

## Other methods

| Method | |
|---|---|
| `Loader::license(): ?array` | current license for your application: `valid`, `error`, `id`, `type`, `expires_at`, `support_until`, `updates_until`, `domains`, `ips`, `macs`, `paths` |
| `Loader::read(string $path): string` | decrypt an encrypted data file |
| `Loader::file(string $path)` / `Loader::dir(string $path)` | original path for a `pyp://` path |
| `Loader::hostInfo(): array` | what the loader reports (`domain`, `hostname`, `ips`, `macs`) |
| `Loader::checkRestrictions(array $license, array $host): ?string` | `null` or `expired`/`domain`/`ip`/`mac` |
| `Activation::run()` | render the activation page (used by `activate.php`) |

## Error types

`LicenseException::$type` and the `error` field of JSON responses:

| Type | Meaning | Activation page |
|---|---|---|
| `missing` | no license key configured | yes |
| `expired` | license expired | yes |
| `unauthorized` | revoked, activated on another installation, or not valid for this domain/IP/MAC/path | yes |
| `updates` | this version was built after the license's update period | yes |
| `invalid` | unknown key, or the answer was not correctly signed | yes |
| `unreachable` | license server not reachable and no usable cached grant | no (503) |
| `key` | external key missing | no |
| `corrupt` | file damaged or modified | no |
| `denied` | forbidden access to protected PHP | no |

## Environment summary

```bash
PYP_LICENSE=PYP-XXXXX-...      # license key
PYP_LICENSE_FILE=/etc/app/license.php
PYP_DOMAIN=shop.example.com    # recommended for CLI scripts and behind proxies
PYP_IP=203.0.113.5
PYP_ACTIVATION_TOKEN=...       # protects activate.php (min. 12 characters)
PYP_CACHE_DIR=/var/cache/pyp
```
