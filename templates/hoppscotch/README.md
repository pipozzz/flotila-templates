# Hoppscotch

API development platform (a Postman alternative) for REST, GraphQL and WebSocket requests with shared workspaces, the all-in-one image (app, admin dashboard and backend on one domain) with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:hoppscotch` (or `hoppscotch`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. api.example.com |
| `version` | default `latest`: Tag of the hoppscotch/hoppscotch image |
| `data_encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain>/admin right away: the onboarding sets up a sign-in method (GitHub, Google or Microsoft OAuth, or email links over SMTP), and the first user who signs in there becomes the admin. OAuth callback URLs are https://<domain>/backend/v1/auth/<github|google|microsoft>/callback. The app itself is at https://<domain>.

See [template.yaml](template.yaml) for what it creates.
