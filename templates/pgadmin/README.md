# pgAdmin

Web administration and query tool for PostgreSQL servers; its settings and saved servers on a volume backed up daily.

Deploy it in flotila as `official:pgadmin` (or `pgadmin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pgadmin.example.com |
| `version` | default `latest`: Tag of the dpage/pgadmin4 image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. Add a server with the host and port from a database's credentials in flotila.

See [template.yaml](template.yaml) for what it creates.
