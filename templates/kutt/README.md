# Kutt

URL shortener with custom domains, link statistics, expiring and password-protected links and an API, with PostgreSQL backed up daily and Redis as its cache.

Deploy it in flotila as `official:kutt` (or `kutt`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. go.example.com |
| `version` | default `latest`: Tag of the kutt/kutt image |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. Sign-up and anonymous links are off; set DISALLOW_REGISTRATION=false in the app's env to let others register (MAIL_* variables for verification emails).

See [template.yaml](template.yaml) for what it creates.
