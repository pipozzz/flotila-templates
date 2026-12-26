# Kener

Status page with monitors (HTTP, ping, DNS, TCP, SSL, API), incidents and maintenance windows, with PostgreSQL backed up daily and Redis. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:kener` (or `kener`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. status.example.com |
| `version` | default `latest`: Tag of the rajnandan1/kener image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: whoever opens it first creates the admin account (Manage > Create admin). Add monitors in the manage area at https://<domain>/manage.

See [template.yaml](template.yaml) for what it creates.
