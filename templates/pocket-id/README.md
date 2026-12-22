# Pocket ID

Simple OpenID Connect provider that signs users in with passkeys only, with a PostgreSQL database backed up daily (uploads stored in it too).

Deploy it in flotila as `official:pocket-id` (or `pocket-id`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. id.example.com |
| `version` | default `latest`: Tag of the ghcr.io/pocket-id/pocket-id image |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain>/setup right away to create the admin account and register its passkey, then add OIDC clients under Administration.

See [template.yaml](template.yaml) for what it creates.
