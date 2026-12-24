# Cal.com

Scheduling platform (a Calendly alternative) with booking pages, event types, availability and calendar integrations, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:calcom` (or `calcom`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. cal.example.com |
| `version` | default `latest`: Tag of the calcom/cal.com image (amd64; -arm tags for ARM nodes) |
| `nextauth_secret` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the setup wizard creates the first (admin) user. Calendar and video integrations need their own API keys in the env (see Cal.com's .env.example); email needs EMAIL_FROM and EMAIL_SERVER_* in the env. The image is large (about 1.6 GB) and the first start migrates the database: give it several minutes.

See [template.yaml](template.yaml) for what it creates.
