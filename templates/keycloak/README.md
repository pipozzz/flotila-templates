# Keycloak

Identity and access management (SSO with OpenID Connect and SAML) with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:keycloak` (or `keycloak`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. auth.example.com |
| `version` | default `latest`: Tag of the quay.io/keycloak/keycloak image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain>/admin and sign in as <admin_user> with the admin password you chose, then create a permanent admin: the bootstrap one is temporary.

See [template.yaml](template.yaml) for what it creates.
