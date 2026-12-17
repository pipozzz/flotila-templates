# Umami

Privacy-friendly web analytics with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:umami` (or `umami`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required |
| `version` | default `postgresql-latest` |
| `app_secret` | generated if empty |

See [template.yaml](template.yaml) for what it creates.
