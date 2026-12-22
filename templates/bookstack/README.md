# BookStack

Wiki organised as shelves, books, chapters and pages, with a MariaDB database backed up daily. Needs a flotila newer than 0.23 (secret length).

Deploy it in flotila as `official:bookstack` (or `bookstack`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wiki.example.com |
| `version` | default `latest`: Tag of the lscr.io/linuxserver/bookstack image |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as admin@admin.com with the password password, then change both right away.

See [template.yaml](template.yaml) for what it creates.
