# License server

Every encoded application with `--server=URL` asks that URL whether it may run. You have three options:

| Option | For |
|---|---|
| **Demo license server** ([pyp-license-server](https://github.com/ProtectYourePHP/pyp-license-server)) | web UI for projects and licenses, activity log, Docker - start here |
| Reference endpoint (`php bin/pyp serve`) | testing, very small setups; licenses in a JSON file, managed with the CLI |
| Your own implementation | integrate with your shop/billing; any language - see the [protocol](../reference/protocol) |

## Demo license server

Plain PHP 8.1+ and SQLite, no framework.

### Install with Docker

```bash
git clone https://github.com/ProtectYourePHP/pyp-license-server.git
cd pyp-license-server
docker compose up -d --build
docker compose exec license-server cat /var/www/app/data/setup-token.txt
```

Open `http://localhost:8080/admin`, enter the setup token and create the administrator.
Put a TLS reverse proxy in front of it and set `PYP_TRUST_PROXY=1`.

### Install on web hosting

1. Upload the repository; set the document root to `public/`.
2. Make `data/` writable for PHP (or set `PYP_DATA_DIR` to a directory outside the web root).
3. Run `php bin/pyp-server init` (or open `/admin`) and follow the setup.

Requires `pdo_sqlite` and `sodium`.

### Workflow

1. **Projects → New project** (or import an existing `pyp.project.json` so files you already encoded keep working).
2. Download `pyp.project.json` (password required) and encode with the license URL shown on the project page:
   `--server=https://licenses.example.com/api/v1/license`.
3. **Licenses → New license**: type, periods and restrictions; keep the **activation lock** on so the
   license binds itself to the first installation. Send the key to the customer.
4. Watch **Activity** for checks, refusals, domains and installation paths. After a server move,
   use **Reset activation** on the license.

### Configuration

| Variable | Default | |
|---|---|---|
| `PYP_DATA_DIR` | `./data` | SQLite database, app key, sessions |
| `PYP_APP_KEY` | `data/app.key` | base64, 32 bytes - encrypts project secrets. **Back it up with the database.** |
| `PYP_APP_NAME` | `PYP License Server` | shown in the UI |
| `PYP_RATE_LIMIT` | `120` | license API requests per IP and minute |
| `PYP_TRUST_PROXY` | `0` | trust `X-Forwarded-For` / `X-Forwarded-Proto` |
| `PYP_ADMIN_EMAIL`, `PYP_ADMIN_PASSWORD` | | create the first admin without the web setup |

### Maintenance CLI

```bash
php bin/pyp-server init
php bin/pyp-server user:create admin@example.com      # password from PYP_PASSWORD or prompt
php bin/pyp-server user:password admin@example.com
php bin/pyp-server project:create "My Shop"
php bin/pyp-server project:import pyp.project.json
php bin/pyp-server project:export prj_0123456789ab
```

### Security

* project secrets and signing keys encrypted at rest with the app key,
* web setup requires a one-time token from the server's file system,
* CSRF tokens, CSP, `X-Frame-Options`, `HttpOnly`/`SameSite` session cookies, login rate limit,
* downloading a project file requires the admin password.

## Reference endpoint

```bash
php bin/pyp license:create --data=pyp.server.json --domain=*.customer.com --expires=365d
php bin/pyp serve --listen=127.0.0.1:8080 --data=pyp.server.json
```

Keep `pyp.server.json` outside any web root - it contains the project secrets.
