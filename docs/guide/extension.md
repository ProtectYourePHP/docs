# Native extension

`pyp` is an optional PHP extension. The loader works without it and uses it automatically when
it is installed.

## Install

```bash
pie install protectyourephp/pyp-ext
```

[PIE](https://github.com/php/pie) is the PHP Foundation's installer for extensions (the successor
of PECL). It builds the extension on Linux/macOS, downloads a prebuilt DLL on Windows, and adds
`extension=pyp` to `php.ini`.

From source:

```bash
git clone https://github.com/ProtectYourePHP/pyp-ext.git && cd pyp-ext
phpize && ./configure --enable-pyp && make && make test TESTS=tests
sudo make install   # then add extension=pyp to php.ini
```

Supported: PHP 8.1 - 8.5, NTS and ZTS, Linux, macOS, Windows (x64).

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

## Roadmap

The next version (`loader_api` 2) adds a **compile hook**: the extension decrypts PYP files in C
while PHP compiles them, so

* decrypted source never exists as a PHP string (the main gap of the pure PHP loader),
* OPcache can cache protected code,
* the license key share never enters userland memory.

The file format and the license protocol stay the same; files encoded today keep working.
