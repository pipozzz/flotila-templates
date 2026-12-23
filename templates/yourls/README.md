# YOURLS

Your own URL shortener with click statistics, a bookmarklet, an API and plugins, with a MariaDB database backed up daily.

Deploy it in flotila as `official:yourls` (or `yourls`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. go.example.com |
| `version` | default `latest`: Tag of the yourls image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |
| `cookie_key` | secret, generated if empty |

After the deploy: Open https://<domain>/admin/install.php and click Install YOURLS to create the tables, then sign in at https://<domain>/admin/ as <admin_user> with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
