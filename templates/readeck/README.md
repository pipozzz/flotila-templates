# Readeck

Read-it-later app that saves web pages, articles and videos for offline reading with highlights and e-book export, with a PostgreSQL database backed up daily and the saved content on a volume.

Deploy it in flotila as `official:readeck` (or `readeck`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. read.example.com |
| `version` | default `latest`: Tag of the codeberg.org/readeck/readeck image |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. The saved pages are files on the data volume: back them up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
