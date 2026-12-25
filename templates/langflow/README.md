# Langflow

Visual builder for AI agents and RAG flows that serves them as APIs and MCP servers, with PostgreSQL backed up daily and its files on a volume. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:langflow` (or `langflow`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. flows.example.com |
| `version` | default `latest`: Tag of the langflowai/langflow image |
| `admin_user` | default `admin` |
| `admin_password` | required |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Sign-up is off; add users in the admin page. Add model provider keys under Settings > Global variables.

See [template.yaml](template.yaml) for what it creates.
