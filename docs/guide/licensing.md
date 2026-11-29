# Licenses & restrictions

A license belongs to one project and has a key like `PYP-7KQ2M-X9D4R-...` (125 random bits).

| Setting | Effect |
|---|---|
| Type | free text such as `regular`, `extended`, `premium` - your application can read it |
| Expiry date | refused after this date (`expired`) |
| Support until | informational end of support, readable by your application |
| Updates until | versions **built** after this date do not run with this license (`updates`) |
| Activation lock | lock to the first installation: domain, server IP, MAC, installation path |
| Domains | `shop.example.com`, `*.example.com` (subdomains) |
| Installation paths | `/var/www/vhosts/shop.ch/httpdocs` or `/srv/apps/*` (everything below) |
| Server IPs | single addresses or CIDR ranges (`10.0.0.0/8`) |
| MAC addresses | network card binding |
| Cache time (`ttl`) | how long a successful check is cached, i.e. how long an installation runs offline |
| Message | text shown to the customer when the license is refused |
| Revoked | refused (`revoked`), reversible |

Empty restriction lists mean "no restriction". The server checks the restrictions before
handing out the key share, and the loader checks them again on every request using the signed
answer.

## Activation lock

With the activation lock (demo license server), a license binds itself to the installation that
activates it first: the server stores the reported domain, server IPs, MAC addresses and
installation path and refuses every other installation with *"This license is already activated
on another installation"*. Choose per license which values are locked. Values an installation
does not report (for example MAC addresses on hosting with `exec()` disabled and no
[extension](./extension)) are simply not locked.

When a customer moves to a new server, open the license and click **Reset activation** - the
next installation that checks the license is locked to it.

::: tip CLI scripts
The first activation normally happens on the website. If a cron job may check the license first,
set `PYP_DOMAIN` for it - otherwise the server's hostname is locked as the domain.

CLI runs (cron, artisan, workers) without `PYP_DOMAIN` have no domain. Licenses with the signed
field `cli: false` (the default for new licenses, loader/server 1.6+) do not let such runs pass a
domain restriction or activation lock - they must set `PYP_DOMAIN`. Licenses with `cli: true` or
without the field skip the domain check for them, as before. On the reference endpoint use
`pyp license:create --cli-without-domain` to allow it; the demo server has an *Allow CLI runs
without a domain* checkbox on the license form (existing licenses stay allowed).
:::

## Update period

Every encoded file contains its build time. When a license has *Updates until*, files built
after that date refuse to run with error `updates`; older versions keep working. The customer is
sent to the activation page and can enter a license with a longer update period.

## Reading the license in your application

```php
$license = \Pyp\Loader::license();   // null when online licensing is not used
if ($license && $license['type'] === 'premium') { /* enable premium features */ }
if ($license && $license['support_until'] && strtotime($license['support_until']) > time()) {
    // show the support contact
}
```

Keys: `valid`, `error`, `id`, `type`, `expires_at`, `support_until`, `updates_until`, `domains`, `ips`, `macs`, `paths`.

## Business models

| Model | How |
|---|---|
| Trial | expiry in 14 days, short cache time |
| Subscription | expiry at the end of the paid period, extend on renewal |
| Perpetual, single site | no expiry, bind to the domain |
| On-premise | bind to server IPs or MAC addresses |
| Site license | `*.customer.com` |

## Revocation and changes

Changes take effect when the installation's cached answer expires - at most after the cache
time (`ttl`). Use short cache times (e.g. 300 s) where fast revocation matters, longer ones
(hours, days) where uptime during license server outages matters more.

## Managing licenses

* **Demo license server:** web UI, see [License server](./license-server).
* **Reference endpoint (CLI):**

```bash
php bin/pyp license:create --domain=*.customer.com --ip=203.0.113.0/24 --expires=2027-06-30 \
  --ttl=3600 --message="Contact sales@example.com" --note="Order 1042"
php bin/pyp license:list
php bin/pyp license:revoke PYP-XXXXX-...
```

::: warning Client-reported values
Domain, IP and MAC are reported by the customer's server. They stop accidental or casual copying,
not a customer who modifies the loader. The key share from your server is what really prevents
running without a license.
:::
