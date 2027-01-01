# Apache Superset

Data exploration and dashboards over SQL databases, with a chart builder, a SQL editor, and roles; the admin made before the first start, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:superset` (or `superset`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. superset.example.com |
| `version` | default `6.1.0-dev`: Tag of the apache/superset image; take one that ends with -dev, the others have no database drivers |
| `admin_user` | default `admin`: Signs in the administrator |
| `admin_email` | required: Address of the administrator |
| `admin_password` | required, secret: Of the administrator |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the admin's username and password, then connect a database under Settings → Database Connections. Drivers of PostgreSQL, MySQL, BigQuery and Trino are in the image; others need an image of your own. Scheduled reports and alerts are not set up: they need a worker and Redis.

See [template.yaml](template.yaml) for what it creates.
