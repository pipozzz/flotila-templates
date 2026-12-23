# Adminer

Database management in one page for PostgreSQL, MySQL, MariaDB, SQLite and more; stateless.

Deploy it in flotila as `official:adminer` (or `adminer`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. adminer.example.com |
| `version` | default `latest`: Tag of the adminer image |

After the deploy: Open https://<domain> and sign in to a database with its server (host:port), user, password and database name: in flotila, a database's page shows them under Credentials. Nobody gets in without a database's credentials, but the sign-in form is public: limit who reaches it with the service's Access settings (allowed IPs or Sign in with flotila) if you like.

See [template.yaml](template.yaml) for what it creates.
