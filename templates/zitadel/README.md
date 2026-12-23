# Zitadel

Identity and access management (SSO with OpenID Connect, SAML and passkeys, multi-tenant organizations) with a PostgreSQL database backed up daily. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:zitadel` (or `zitadel`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. auth.example.com |
| `version` | default `latest`: Tag of the ghcr.io/zitadel/zitadel image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it: at least 8 characters with upper and lower case, a number and a symbol |
| `masterkey` | secret, generated if empty |

After the deploy: Open https://<domain>/ui/console and sign in as <admin_user>@zitadel.<domain> with the admin password you chose. Keep the masterkey in the app's env: it encrypts the stored keys.

See [template.yaml](template.yaml) for what it creates.
