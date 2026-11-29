# CLI

## `pyp` (encoder repository)

```text
pyp init [--project-file=pyp.project.json] [--name=NAME]
pyp encode --src=DIR --out=DIR [options]
pyp license:create [--data=pyp.server.json] [--project-file=...] [--expires=30d|2027-01-01]
    [--domain=a.com,*.b.com] [--ip=1.2.3.4,10.0.0.0/8] [--mac=aa:bb:..] [--message=TEXT]
    [--cli-without-domain] [--ttl=3600] [--note=TEXT]
pyp license:list   [--data=...]
pyp license:revoke KEY [--data=...]
pyp serve [--listen=127.0.0.1:8080] [--data=pyp.server.json]
```

### `pyp init`

Creates `pyp.project.json` with a project id, a 32 byte project secret and an Ed25519 signing
key pair. Refuses to overwrite an existing file.

### `pyp encode`

| Option | Default | |
|---|---|---|
| `--src`, `--out` | required | source and output directory (output must not contain the source) |
| `--project-file` | `pyp.project.json` | |
| `--server` | | license URL, `http(s)://` |
| `--license` | | license key baked into the build |
| `--product` | project name | shown on the activation page |
| `--external-key` | | `file:PATH` or `env:NAME` |
| `--external-key-value` | generated + printed | |
| `--no-obfuscate` | off | |
| `--keep-docblocks` | off | |
| `--ext` | `php,phtml,inc` | |
| `--data-ext` | none | |
| `--exclude` | none | comma separated fnmatch patterns |
| `--message-<type>` | built-in texts | `missing`, `expired`, `unauthorized`, `unreachable`, `invalid` |
| `--grace` | `0` | seconds |
| `--loader-dir` | `pyp` | |
| `--activation-url` | derived | |
| `--allow-change` | off | replacing an active license on the activation page also needs the activation token |

Exit code `1` on errors; warnings (e.g. `__DIR__` in constant expressions) go to stderr.

### `pyp license:create`

Prints the new key. `--expires` accepts `30d` or any date `strtotime()` understands. Creates the
project entry in the data file on first use.

New licenses are strict: a CLI run without a domain (no `PYP_DOMAIN`) does not pass a domain
restriction. `--cli-without-domain` sets `cli: true` and allows such runs.

## `pyp-server` (demo license server)

```text
pyp-server init                      create database + app key, print the setup token
pyp-server user:create EMAIL         create an admin (password from env PYP_PASSWORD or prompt)
pyp-server user:password EMAIL       set a new password
pyp-server user:2fa-reset EMAIL      remove two-factor authentication (lost authenticator and recovery codes)
pyp-server project:create NAME       create a project
pyp-server project:import FILE       import a pyp.project.json
pyp-server project:export ID         print the pyp.project.json of a project (contains secrets)
pyp-server serve [127.0.0.1:8080]    run the PHP built-in web server
```
