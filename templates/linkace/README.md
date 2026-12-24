# LinkAce

Bookmark archive with tags, lists, link monitoring and Wayback Machine backups, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:linkace` (or `linkace`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. links.example.com |
| `version` | default `latest`: Tag of the linkace/linkace image |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away and run the setup: in the database step choose PostgreSQL and keep the values filled in from the env (the password is the database's, on its page under Credentials, or env | grep DB_ in the app's terminal) and confirm overwriting the tables the release command made, then create the admin account. Mail needs MAIL_* variables in the env.

See [template.yaml](template.yaml) for what it creates.
