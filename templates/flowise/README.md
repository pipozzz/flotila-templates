# Flowise

Visual builder for LLM apps and agents, with a PostgreSQL database backed up daily; files on a volume.

Deploy it in flotila as `official:flowise` (or `flowise`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. flowise.example.com |
| `version` | default `latest`: Tag of the flowiseai/flowise image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> to create the admin account.

See [template.yaml](template.yaml) for what it creates.
