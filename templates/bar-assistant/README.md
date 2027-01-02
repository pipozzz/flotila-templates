# Bar Assistant

Cocktail recipes and your home bar with the Salt Rim web app, what you can make from the bottles on the shelf, shopping lists, ratings, menus and import from recipe pages; the first account made before the start, a Meilisearch for the search and files on a volume backed up daily. Needs flotila 0.33 or newer (service addresses, config files).

Deploy it in flotila as `official:bar-assistant` (or `bar-assistant`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bar.example.com |
| `version` | default `6.17.1`: Tag of the barassistant/server image |
| `ui_version` | default `5.15.1`: Tag of the barassistant/salt-rim image |
| `admin_name` | default `Admin`: Of the first account |
| `admin_email` | required: Of the first account |
| `admin_password` | required, secret: Of the first account, at least 5 characters |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in with the email and password and make a bar; it can start with about 600 recipes and 250 ingredients. Sign-up is closed: to let people in, set ALLOW_REGISTRATION to true in the env of <name>-server and <name>, then invite them with the bar's code. The API is at https://<domain>/bar.

See [template.yaml](template.yaml) for what it creates.
