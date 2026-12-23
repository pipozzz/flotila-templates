# Joplin Server

Sync server for the Joplin note-taking apps, with sharing and publishing of notes, with a PostgreSQL database backed up daily (notes and attachments are stored in it). Needs flotila 0.13 or newer (health check host).

Deploy it in flotila as `official:joplin` (or `joplin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. joplin.example.com |
| `version` | default `latest`: Tag of the joplin/server image |

After the deploy: Open https://<domain> and sign in as admin@localhost / admin, then change the email and password right away (Admin, Users). In the Joplin apps pick Joplin Server as the sync target with https://<domain>.

See [template.yaml](template.yaml) for what it creates.
