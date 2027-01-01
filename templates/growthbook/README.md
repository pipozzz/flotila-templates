# GrowthBook

Feature flags and A/B tests analyzed over your own data warehouse, with SDKs for many languages; the admin made before the first start, with MongoDB and uploads on a volume, both backed up daily.

Deploy it in flotila as `official:growthbook` (or `growthbook`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the UI, e.g. growthbook.example.com |
| `api_domain` | required: Public domain of the API, which the UI and SDKs call, e.g. growthbook-api.example.com |
| `version` | default `5.2.2`: Tag of the growthbook/growthbook image |
| `organization` | default `My organization`: Name of your organization, at least 3 characters |
| `admin_email` | required: Signs in the administrator |
| `admin_password` | required, secret: At least 8 characters |
| `jwt_secret` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the admin's email and password. SDKs connect to https://<api_domain>, which needs its DNS record too. Invite people under Settings → Members: others can make an account, but it sees nothing without an invitation.

See [template.yaml](template.yaml) for what it creates.
