# Redash

SQL dashboards and visualisations over many data sources, as a web server, a scheduler and a worker, with a PostgreSQL database backed up daily and Redis for the job queues.

Deploy it in flotila as `official:redash` (or `redash`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. dash.example.com |
| `version` | default `26.9.0`: Tag of the redash/redash image (its latest tag is from 2019) |
| `cookie_secret` | secret, generated if empty |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the setup page creates the admin account and the organisation. Email (invitations, alerts) needs REDASH_MAIL_SERVER, REDASH_MAIL_PORT, REDASH_MAIL_USERNAME, REDASH_MAIL_PASSWORD, REDASH_MAIL_USE_TLS and REDASH_MAIL_DEFAULT_SENDER in the env.

See [template.yaml](template.yaml) for what it creates.
