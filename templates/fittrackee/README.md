# FitTrackee

Workout tracker for running, cycling, hiking and more, with maps, charts, records, gear and statistics from GPX, FIT, TCX and KML files or typed in; the owner made before the first start, a worker for archives and exports, a PostgreSQL database with PostGIS and files on a volume, both backed up daily.

Deploy it in flotila as `official:fittrackee` (or `fittrackee`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. workouts.example.com |
| `version` | default `v1.4.1`: Tag of the fittrackee/fittrackee image |
| `admin_user` | default `admin`: Of the owner, 3 to 30 letters, digits or _ |
| `admin_email` | required: Of the owner |
| `admin_password` | required, secret: Of the owner, at least 8 characters |
| `timezone` | default `Europe/Paris`: Of the owner, an area and a city, e.g. Europe/Berlin |
| `secret_key` | secret, generated if empty |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password. Sign-up is closed: to let people in, raise the number of active users under Administration > Application. Maps come from OpenStreetMap. Mail needs EMAIL_URL and SENDER_EMAIL in the app's env.

See [template.yaml](template.yaml) for what it creates.
