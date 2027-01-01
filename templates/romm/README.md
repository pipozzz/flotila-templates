# RomM

Library for your retro games that adds covers and details, plays many of them in the browser and keeps saves in sync; admin account made on the first start, with PostgreSQL, Redis and the library on a volume backed up daily.

Deploy it in flotila as `official:romm` (or `romm`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. games.example.com |
| `version` | default `5.5.2`: Tag of the rommapp/romm image |
| `admin_user` | default `admin`: Letters, digits, - and _ |
| `admin_email` | required |
| `admin_password` | required, secret |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in as <admin_user> with the password you chose, upload games and start a scan. Details and covers come from Hasheous without an account; add keys for IGDB, ScreenScraper or SteamGridDB in the app's env for more. The daily backup holds the whole library.

See [template.yaml](template.yaml) for what it creates.
