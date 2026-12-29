# Grocy

Household manager for groceries, stock and expiry dates, shopping lists, recipes, chores and batteries; admin account from params, SQLite database on a volume backed up daily.

Deploy it in flotila as `official:grocy` (or `grocy`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. grocy.example.com |
| `version` | default `4.8.0`: Tag of the lscr.io/linuxserver/grocy image |
| `admin_user` | default `admin` |
| `admin_password` | required |
| `currency` | default `EUR`: ISO code, e.g. EUR |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Add the household under Settings > Manage users. Currency and other settings are in /config/data/config.php on the app's volume.

See [template.yaml](template.yaml) for what it creates.
