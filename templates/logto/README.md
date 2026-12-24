# Logto

Identity and access management (an Auth0 alternative) with OpenID Connect, OAuth 2.0, social and enterprise sign-in, as the sign-in endpoint and the admin console on their own domains, with a PostgreSQL database backed up daily and Redis as the shared cache. Needs flotila 0.16 or newer (sidecars).

Deploy it in flotila as `official:logto` (or `logto`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the sign-in endpoint, e.g. auth.example.com |
| `admin_domain` | required: Public domain of the admin console, e.g. auth-admin.example.com |
| `version` | default `latest`: Tag of the svhd/logto image |

After the deploy: Open https://<admin_domain> right away: the first visitor creates the admin account of the console. Your apps sign in at https://<domain> (the OIDC issuer is https://<domain>/oidc). Email and SMS connectors are set up in the console.

See [template.yaml](template.yaml) for what it creates.
