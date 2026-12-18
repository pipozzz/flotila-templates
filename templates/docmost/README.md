# Docmost

Collaborative wiki and documentation (a Confluence/Notion alternative), with PostgreSQL backed up daily and Redis; files on a volume.

Deploy it in flotila as `official:docmost` (or `docmost`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. docs.example.com |
| `version` | default `latest`: Tag of the docmost/docmost image |
| `app_secret` | secret, generated if empty |

After the deploy: Open https://<domain> to create the workspace and its owner account.

See [template.yaml](template.yaml) for what it creates.
