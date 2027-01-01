# ChartDB

Database diagram editor that draws a schema from one query's result, edits it visually and exports it as DDL of another database; the diagrams stay in each visitor's browser and nothing is stored on the server.

Deploy it in flotila as `official:chartdb` (or `chartdb`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. diagrams.example.com |
| `version` | default `1.21.0`: Tag of the ghcr.io/chartdb/chartdb image |

After the deploy: Open https://<domain> and start with an empty diagram or paste the result of the query it shows for your database. Diagrams are kept in the browser only: save important ones with Backup → Export Diagram. Everyone who opens the address can use it, but nobody sees the diagrams of others.

See [template.yaml](template.yaml) for what it creates.
