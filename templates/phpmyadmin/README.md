# phpMyAdmin

The well-known web administration of MySQL and MariaDB; sign in with a database's own credentials, stateless.

Deploy it in flotila as `official:phpmyadmin` (or `phpmyadmin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pma.example.com |
| `version` | default `5.2.3`: Tag of the phpmyadmin image |
| `upload_limit` | default `64M`: Largest SQL file to import, e.g. 64M |
| `blowfish_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with a database's server (host:port), user and password: in flotila, a database's page shows them under Credentials. Nobody gets in without them, but the sign-in form is public and reaches any server the app can: limit who opens it with the service's Access settings (allowed IPs or Sign in with flotila).

See [template.yaml](template.yaml) for what it creates.
