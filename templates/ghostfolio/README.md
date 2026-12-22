# Ghostfolio

Wealth management for stocks, ETFs and crypto that tracks your portfolio's performance, with PostgreSQL backed up daily and Redis as the cache.

Deploy it in flotila as `official:ghostfolio` (or `ghostfolio`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wealth.example.com |
| `version` | default `latest`: Tag of the ghostfolio/ghostfolio image |
| `access_token_salt` | secret, generated if empty |
| `jwt_secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away and click Get Started: the first account becomes the admin. Ghostfolio signs in with a security token instead of a password: keep the token it shows.

See [template.yaml](template.yaml) for what it creates.
