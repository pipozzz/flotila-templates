# Snipe-IT

IT asset management for hardware, licenses, accessories and consumables with check-in/check-out and audits, with a MariaDB database backed up daily; uploads on a volume. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:snipe-it` (or `snipe-it`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. assets.example.com |
| `version` | default `latest`: Tag of the snipe/snipe-it image |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the setup wizard checks the configuration and creates the first admin account. Email (password resets, alerts) needs MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_FROM_ADDR and MAIL_FROM_NAME in the env.

See [template.yaml](template.yaml) for what it creates.
