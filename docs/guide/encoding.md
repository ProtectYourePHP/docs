# Encoding

```bash
php bin/pyp encode --src=DIR --out=DIR [options]
```

The encoder walks `--src` and writes to `--out`:

| File | Result |
|---|---|
| `*.php`, `*.phtml`, `*.inc` (`--ext`) | encrypted PHP: a tiny stub + encrypted container |
| extensions in `--data-ext` | encrypted data files (templates, XML, ...) |
| `pyp.project.json`, `pyp.server.json` | **skipped** (contain secrets) |
| `.git`, `.svn`, `.hg`, `--exclude` patterns | skipped |
| everything else | copied unchanged |

It also creates `--loader-dir` (default `pyp/`) with `pyp-loader.php`, `activate.php`,
`pyp-config.php` (public settings) and an `.htaccess` that only allows the activation page.

## Key layers

Every file has its own key, derived from up to three parts:

| Layer | Option | Where the secret lives |
|---|---|---|
| Embedded | always | in the file (alone it is obfuscation, not protection) |
| **Server (dynamic)** | `--server=URL` | handed out by your license URL after a successful check |
| **External** | `--external-key=file:/etc/app/pyp.key` or `env:APP_PYP_KEY` | only on the customer's server |

```bash
# external key: the value is printed if you do not pass one
php bin/pyp encode --src=app --out=dist --external-key=env:APP_PYP_KEY --external-key-value='long random value'
```

Combine `--server` and `--external-key` for the strongest setup.

## Options

| Option | |
|---|---|
| `--project-file=FILE` | default `pyp.project.json` |
| `--server=URL` | license URL (enables dynamic keys and the activation page) |
| `--license=KEY` | bake a license key into this build (per-customer builds) |
| `--product=NAME` | product name on the activation page |
| `--external-key=file:PATH\|env:NAME`, `--external-key-value=SECRET` | external key layer |
| `--no-obfuscate` | keep local variable names |
| `--keep-docblocks` | keep `/** */` comments (Doctrine, Symfony, PHPUnit annotations) |
| `--ext=php,phtml,inc` | extensions encoded as PHP |
| `--data-ext=xml,tpl,twig` | extensions encrypted as data |
| `--exclude=tests/*,*.md` | fnmatch patterns on the relative path |
| `--message-missing\|expired\|unauthorized\|unreachable\|invalid=TEXT` | custom messages |
| `--grace=SECONDS` | keep running this long past the cache time when the license server is down |
| `--loader-dir=pyp` | where the loader directory is placed inside `--out` |
| `--activation-url=URL` | URL of `activate.php` if it cannot be derived from the document root |
| `--allow-change` | allow replacing an active license on the activation page (needs the activation token, see [Activation page](./activation)) |

## Obfuscation

* comments are removed and whitespace collapsed,
* local variables inside functions, methods and closures are renamed per scope.

Not renamed: class, method, property and function names (public API, reflection), variables at
file level (shared with templates and included files), parameters of public functions (named
arguments), and every variable in scopes that use `eval`, `include`, `compact`, `extract` or `$$`.

## Things to know

* **PHP 8.4 syntax** (property hooks, asymmetric visibility) is supported. The encoder parses with
  the PHP version it runs on, so encode with the newest PHP your code uses.
* **`__FILE__` / `__DIR__`** keep pointing to the original location. Inside constant expressions
  (`const`, property and parameter defaults, attributes) they become `pyp://<original path>`, which
  the loader resolves for `include`, file reads, `is_file()` and directory listings. The encoder lists
  these places as warnings.
* Files using `__halt_compiler()` data (e.g. phar stubs) should be excluded.
* **Encode your entry points** (`index.php`, front controllers): unencoded files keep running without a license.
