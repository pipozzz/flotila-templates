# Homebox

Home inventory and organization system for items, locations, warranties and maintenance with labels and QR codes, with a PostgreSQL database backed up daily and attachments on a volume.

Deploy it in flotila as `official:homebox` (or `homebox`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. inventory.example.com |
| `version` | default `latest`: Tag of the ghcr.io/sysadminsmedia/homebox image |
| `api_key_pepper` | secret, generated if empty |

After the deploy: Open https://<domain> and register the first account. Then set HBOX_OPTIONS_ALLOW_REGISTRATION=false in the app's env if nobody else should register. Attachments are files on the data volume: back them up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
