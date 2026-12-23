# LibreChat

Self-hosted AI chat for OpenAI, Anthropic, Google and other models with agents and file uploads, with MongoDB backed up daily and Meilisearch for searching conversations; uploads and images on volumes. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:librechat` (or `librechat`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chat.example.com |
| `version` | default `latest`: Tag of the ghcr.io/danny-avila/librechat image |
| `registration` | default `true`: true or false |
| `creds_key` | secret, generated if empty |
| `creds_iv` | secret, generated if empty |
| `jwt_secret` | secret, generated if empty |
| `jwt_refresh_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and register: the first account becomes the admin. Then add the API keys of your model providers to the app's env (e.g. OPENAI_API_KEY, ANTHROPIC_API_KEY, GOOGLE_KEY; the value user_provided lets each user enter their own) and set ALLOW_REGISTRATION to false once everyone has an account.

See [template.yaml](template.yaml) for what it creates.
