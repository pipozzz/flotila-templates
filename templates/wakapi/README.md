# Wakapi

Self-hosted, WakaTime-compatible backend for coding statistics from your editor's WakaTime plugin, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:wakapi` (or `wakapi`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wakapi.example.com |
| `version` | default `latest`: Tag of the ghcr.io/muety/wakapi image |
| `password_salt` | secret, generated if empty |

After the deploy: Open https://<domain> and sign up. Then point the WakaTime plugin of your editor at https://<domain>/api with the API key from your settings page. Set WAKAPI_ALLOW_SIGNUP=false in the env once everyone has an account.

See [template.yaml](template.yaml) for what it creates.
