# n8n

Workflow automation with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:n8n` (or `n8n`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required |
| `version` | default `latest` |
| `timezone` | default `UTC` |
| `encryption_key` | generated if empty |

See [template.yaml](template.yaml) for what it creates.
