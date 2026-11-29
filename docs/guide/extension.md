# Native extension

`pyp` is an optional PHP extension. The loader works without it and uses it automatically when
it is installed.

Supported: PHP 8.1 - 8.5, NTS and TS, Linux x86_64, macOS, Windows x64.
Prebuilt files are attached to every [release](https://github.com/ProtectYourePHP/pyp-ext/releases).

## Which build do I need?

```bash
php -v                                   # PHP version
php -i | grep -E "Thread Safety|Compiler|PHP Extension Build"
php -i | grep extension_dir              # where extensions go
```

`Thread Safety => disabled` means **nts**, `enabled` means **ts**. On Windows, PHP 8.1 - 8.3 use
**vs16**, PHP 8.4+ **vs17** (also shown in `PHP Extension Build`, e.g. `API20250925,NTS,VS17`).

## Install on Windows

1. Download `php_pyp-0.1.0-<php>-<nts|ts>-<vs16|vs17>-x86_64.zip` from the release.
2. Copy the DLL into `extension_dir` and rename it to **`php_pyp.dll`**:

   ```powershell
   Expand-Archive php_pyp-0.1.0-8.5-nts-vs17-x86_64.zip -DestinationPath pyp
   Copy-Item pyp\php_pyp-0.1.0-8.5-nts-vs17-x86_64.dll C:\php\ext\php_pyp.dll
   ```

3. Add `extension=pyp` to `php.ini` and restart the web server / PHP-FPM / IIS app pool.

## Install on Linux

**Recommended: the installer script.** One command sets up (or updates) the extension for every PHP
version on the server - Plesk, cPanel/CloudLinux, DirectAdmin, aaPanel, Debian/Ubuntu (also
HestiaCP, ISPConfig, KeyHelp), Remi on RHEL/Alma/Rocky and plain servers:

```bash
curl -fsSL https://raw.githubusercontent.com/ProtectYourePHP/pyp-ext/main/install.sh | sudo bash
```

It compiles the extension for each PHP 8.1+ (installing the compiler and the PHP development package
after asking), falls back to the prebuilt build, enables it for the CLI **and** PHP-FPM (including
Plesk's per-domain FPM pools), restarts the matching services and checks the result. Run it again to
update. Options: `--list`, `--php=/path/to/php`, `--version=X.Y.Z`, `--force`, `--uninstall`, `--yes`,
`--dry-run`, `--help`.

::: tip Plesk
Plesk has one PHP per version under `/opt/plesk/php/X.Y`. The CLI `php` is a different PHP than the
one your domains use - the script covers all of them, so the extension is loaded no matter which PHP
version a domain is switched to.
:::

The manual ways:

With [PIE](https://github.com/php/pie) - builds for your exact PHP:

```bash
pie install protectyourephp/pyp-ext
```

Or prebuilt (x86_64, glibc):

```bash
tar -xzf php_pyp-0.1.0-8.4-nts-linux-x86_64.tar.gz
sudo cp php_pyp-0.1.0-8.4-nts-linux-x86_64/pyp.so "$(php-config --extension-dir)/"
echo "extension=pyp" | sudo tee /etc/php/8.4/mods-available/pyp.ini
sudo phpenmod pyp && sudo systemctl reload php8.4-fpm     # Debian/Ubuntu
```

Or from source (Linux, macOS):

```bash
git clone https://github.com/ProtectYourePHP/pyp-ext.git && cd pyp-ext
phpize && ./configure --enable-pyp && make && make test TESTS=tests NO_INTERACTION=1
sudo make install          # then add extension=pyp to php.ini
```

## Check that it works

```bash
php -m | grep pyp
php -r 'print_r(pyp_ext_info()); print_r(pyp_macs());'
# without changing php.ini:
php -d extension=/full/path/to/php_pyp.dll -r 'var_dump(extension_loaded("pyp"));'
```

On the website, `phpinfo()` shows a section **PYP (ProtectYourePHP) support**. If it works on the
command line but not on the website, the web server uses a different `php.ini`
(see *Loaded Configuration File* in `phpinfo()`).

| Error | Cause |
|---|---|
| `Unable to load dynamic library 'pyp'` | file missing in `extension_dir` or not named `php_pyp.dll` / `pyp.so` |
| `Module compiled with module API=...` | build for another PHP version |
| `... is not a valid Win32 application` | wrong architecture, or ts build on nts PHP (or vice versa) |

## What it does (0.1)

| | |
|---|---|
| `pyp_macs(): array` | MAC addresses of all interfaces, natively - works where `exec()` is disabled |
| `pyp_ext_info(): array` | `version`, `loader_api`, `features` |
| `PYP_EXT_VERSION`, `PYP_LOADER_API` | constants |

```php
var_dump(pyp_ext_info());
// ['version' => '0.1.0', 'loader_api' => 1, 'features' => ['macs' => true, 'compile_hook' => false]]
```

**Using it with encoded applications needs no configuration.** The loader calls `pyp_macs()`
automatically when the extension is loaded, so licenses bound to MAC addresses work even on servers
where `exec()` is disabled.

## Roadmap

The next version (`loader_api` 2) adds a **compile hook**: the extension decrypts PYP files in C
while PHP compiles them, so

* decrypted source never exists as a PHP string (the main gap of the pure PHP loader),
* OPcache can cache protected code,
* the license key share never enters userland memory.

The file format and the license protocol stay the same; files encoded today keep working.
