# DbGate

Database manager in the browser for PostgreSQL, MySQL, MariaDB, MongoDB, Redis, SQLite, ClickHouse and more, with a query editor, charts and import and export; behind its own sign-in, connections on a volume backed up daily.

Deploy it in flotila as `official:dbgate` (or `dbgate`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. db.example.com |
| `version` | default `7.4.0-alpine`: Tag of the dbgate/dbgate image |
| `admin_user` | default `admin` |
| `password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Add a connection with the host, port, user and password shown under Credentials on an add-on's page in flotila. Whoever signs in can use every saved connection: consider limiting the site further in the service's Access settings (allowed IPs).

See [template.yaml](template.yaml) for what it creates.
