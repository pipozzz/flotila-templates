# Endurain

Your own Strava, with activities from GPX, TCX and FIT files, maps, charts, gear, goals, weight and sleep, and followers; the administrator made before the first start, files on a volume backed up daily, a PostgreSQL database.

Deploy it in flotila as `official:endurain` (or `endurain`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sport.example.com |
| `version` | default `v0.22.5`: Tag of the endurain-project/endurain image |
| `admin_name` | default `Administrator`: Of the administrator |
| `admin_user` | default `admin`: Of the administrator |
| `admin_email` | required: Of the administrator |
| `admin_password` | required, secret: Of the administrator, at least 15 characters and not a common one |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `secret_key` | secret, generated if empty |
| `fernet_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. Upload an activity with the plus button, or connect Strava or Garmin Connect in the settings. Nobody can sign up: add people in the server settings. The map comes from OpenStreetMap.

See [template.yaml](template.yaml) for what it creates.
