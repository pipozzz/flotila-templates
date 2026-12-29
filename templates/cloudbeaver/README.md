# CloudBeaver

Database manager in the browser by the makers of DBeaver, for PostgreSQL, MySQL, MariaDB, SQLite, ClickHouse and many more, with users, teams and an SQL editor; admin account from params, settings on a volume backed up daily.

Deploy it in flotila as `official:cloudbeaver` (or `cloudbeaver`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. db.example.com |
| `version` | default `26.3.1`: Tag of the dbeaver/cloudbeaver image |
| `admin_user` | default `cbadmin`: Anything but admin or user, which are the names of its teams |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Add a connection with the host, port, user and password shown under Credentials on an add-on's page in flotila, and people under Administration. Anonymous access is off.

See [template.yaml](template.yaml) for what it creates.
