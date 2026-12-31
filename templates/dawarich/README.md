# Dawarich

Your own location history (an alternative to Google Timeline) with maps, trips, visits and statistics from the phone apps, OwnTracks, Overland or a Google export; PostgreSQL with PostGIS and imports on a volume backed up daily, admin account made on the first start.

Deploy it in flotila as `official:dawarich` (or `dawarich`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. places.example.com |
| `version` | default `1.26.6`: Tag of the freikin/dawarich image |
| `admin_email` | required: The admin signs in with it |
| `admin_password` | required |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. The API key for the phone apps is in the account settings. Sign-up is closed; the admin adds users in the settings. Place names need a geocoding service: set PHOTON_API_HOST or another one in the app's env.

See [template.yaml](template.yaml) for what it creates.
