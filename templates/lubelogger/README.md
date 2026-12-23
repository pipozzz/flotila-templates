# LubeLogger

Vehicle maintenance and fuel mileage tracker with service records, reminders, taxes and attachments; its LiteDB database, documents and keys on volumes.

Deploy it in flotila as `official:lubelogger` (or `lubelogger`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. garage.example.com |
| `version` | default `latest`: Tag of the ghcr.io/hargata/lubelogger image |

After the deploy: Open https://<domain> right away: LubeLogger starts without authentication, so anyone with the address can use it. Turn on authentication under Settings and create the root user first. The database and documents are files on the data volume: back them up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
