# LiteLLM

OpenAI-compatible proxy in front of 100+ LLM providers with virtual keys, budgets, rate limits, spend tracking and an admin UI, with PostgreSQL backed up daily.

Deploy it in flotila as `official:litellm` (or `litellm`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. llm.example.com |
| `version` | default `main-stable`: Tag of the ghcr.io/berriai/litellm image |
| `admin_user` | default `admin` |
| `admin_password` | required: Signs in to the admin UI |
| `master_key` | secret, generated if empty |
| `salt_key` | secret, generated if empty |

After the deploy: Open https://<domain>/ui and sign in as <admin_user> with the admin password. Add models there (they are stored in the database), then create virtual keys. API clients use https://<domain> as the base URL; the master key is the app's env LITELLM_MASTER_KEY.

See [template.yaml](template.yaml) for what it creates.
