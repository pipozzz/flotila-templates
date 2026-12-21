# authentik

Identity provider with single sign-on (OAuth2/OpenID Connect, SAML, LDAP, proxy), a server and a worker, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:authentik` (or `authentik`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. auth.example.com |
| `version` | default `2026.11`: Tag of the ghcr.io/goauthentik/server image |
| `admin_email` | required |
| `admin_password` | required: akadmin signs in with it |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as akadmin with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
