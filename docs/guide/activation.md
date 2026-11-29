# Activation page

When an encoded file is loaded without a valid license - missing, expired, revoked, or not valid
for this domain/IP/MAC - the loader stops **before any protected code runs**:

| Request | Response |
|---|---|
| Browser | `302` to `/pyp/activate.php?reason=missing&return=/original/page` |
| JSON / XHR (`Accept: application/json` or `X-Requested-With`) | `403 {"error": "missing", "message": "...", "activation_url": "/pyp/activate.php?..."}` |
| CLI | message on stderr, exit code 255 |
| `activate.php` has no URL (loader outside the document root) | the activation form is rendered in place, status `403` |

The customer enters the key, the page checks it against your license server, stores it and sends
the customer back to the page they wanted.

![Activation flow](/activation-flow.svg)

## No loopholes

* The activation page runs no protected code, so it cannot redirect to itself.
* A key is only stored after the license server accepted it.
* **An existing license cannot be replaced** by visitors. The first activation (no license stored)
  and replacing a failing license (expired, revoked, not authorized) work without further setup.
  Replacing an **active** license (`encode --allow-change`), or one that only fails because the
  license server is unreachable, always requires the **activation token**; without it the page
  shows a hint instead of the form.
* **Activation token**: set env `PYP_ACTIVATION_TOKEN` (or
  `Loader::configure(['activation_token' => '...'])`, at least 12 characters). Once set, every
  activation on the page needs it.
* CSRF protection (`SameSite=Strict` cookie + form token), CSP, `X-Frame-Options: DENY`, `no-store`.
* `return` only accepts local paths - no open redirects.
* 10 activation attempts per IP per 15 minutes.
* The stored `license.php` starts with a PHP guard and returns 404 when requested.

## Customising

* **Messages**: `--message-missing`, `--message-expired`, `--message-unauthorized`,
  `--message-unreachable`, `--message-invalid`, or a `message` per license on the server.
* **Product name**: `--product="My Shop"`.
* **URL**: derived from the document root; set `--activation-url` (or
  `Loader::configure(['activation_url' => ...])`) when the loader directory is not below it.
