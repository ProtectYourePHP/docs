# Licenses & restrictions

A license belongs to one project and has a key like `PYP-7KQ2M-X9D4R-...` (125 random bits).

| Setting | Effect |
|---|---|
| Expiry date | refused after this date (`expired`) |
| Domains | `shop.example.com`, `*.example.com` (subdomains) |
| Server IPs | single addresses or CIDR ranges (`10.0.0.0/8`) |
| MAC addresses | network card binding |
| Cache time (`ttl`) | how long a successful check is cached, i.e. how long an installation runs offline |
| Message | text shown to the customer when the license is refused |
| Revoked | refused (`revoked`), reversible |

Empty restriction lists mean "no restriction". The server checks the restrictions before
handing out the key share, and the loader checks them again on every request using the signed
answer.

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
