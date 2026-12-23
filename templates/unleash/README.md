# Unleash

Feature flag management with gradual rollouts, targeting and SDKs for most languages, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:unleash` (or `unleash`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. flags.example.com |
| `version` | default `latest`: Tag of the unleashorg/unleash-server image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it (only set when the admin is created) |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose, then create API tokens for your SDKs under Admin settings.

See [template.yaml](template.yaml) for what it creates.
