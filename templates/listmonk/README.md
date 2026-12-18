# listmonk

Newsletter and mailing list manager with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:listmonk` (or `listmonk`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. lists.example.com |
| `version` | default `latest`: Tag of the listmonk/listmonk image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain>/admin and sign in as <admin_user> with the admin password you chose. Set up SMTP under Settings.

See [template.yaml](template.yaml) for what it creates.
