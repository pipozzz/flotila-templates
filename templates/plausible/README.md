# Plausible Analytics

Privacy-friendly web analytics (Community Edition) with PostgreSQL for accounts, backed up daily, and ClickHouse for the events.

Deploy it in flotila as `official:plausible` (or `plausible`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required |
| `version` | default `v3.2` |
| `secret_key_base` | generated if empty |

See [template.yaml](template.yaml) for what it creates.
