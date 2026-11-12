# Getting started

This walks through protecting an application end to end in about five minutes.

## Requirements

* Encoding: PHP 8.1+ with `sodium` and `tokenizer` (both standard)
* Customer servers: PHP 7.4+ with `sodium` (bundled since PHP 7.2); `curl` recommended

## 1. Install the encoder

```bash
git clone https://github.com/ProtectYourePHP/ProtectYourePHP.git pyp
cd pyp
php bin/pyp            # shows the help
```

::: tip Composer
Once published on Packagist: `composer require --dev protectyourephp/protectyourephp`, then use `vendor/bin/pyp`.
:::

## 2. Create a project

A project is one product. It has a secret (mixed into every file key) and a signing key pair
(the license server signs its answers, the loader checks them).

```bash
php bin/pyp init --name="My Shop"
```

This writes `pyp.project.json`. **Keep it private** - it contains the secrets. Never put it into
the directory you encode (the encoder refuses to copy it anyway).

::: tip Using the demo license server?
Create the project in its admin UI instead and download `pyp.project.json` from there.
:::

## 3. Encode

```bash
php bin/pyp encode --src=./my-shop --out=./dist \
  --server=https://licenses.example.com/api/v1/license \
  --product="My Shop" \
  --data-ext=xml,tpl \
  --exclude="tests/*"
```

`dist/` now contains your encrypted application plus a `pyp/` directory with the loader and the
activation page. Ship `dist/` to your customers.

## 4. Run a license server

Either the demo server with admin UI:

```bash
git clone https://github.com/ProtectYourePHP/pyp-license-server.git
cd pyp-license-server && docker compose up -d --build
```

or the minimal reference endpoint that comes with the encoder:

```bash
php bin/pyp license:create --domain=*.customer.com --expires=365d   # prints PYP-XXXXX-...
php bin/pyp serve --listen=127.0.0.1:8080
```

## 5. Activate

When the customer opens the application the first time, they are redirected to
`/pyp/activate.php`, enter the license key, and continue. That's it.

Next: [Encoding options](./encoding) · [Licenses & restrictions](./licensing) · [Activation page](./activation)
