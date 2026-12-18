# Metabase

Business intelligence: questions, dashboards and alerts over your databases, with its own PostgreSQL database backed up daily.

Deploy it in flotila as `official:metabase` (or `metabase`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bi.example.com |
| `version` | default `latest`: Tag of the metabase/metabase image |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> to create the admin account and connect your databases. The first start takes a minute or two.

See [template.yaml](template.yaml) for what it creates.
