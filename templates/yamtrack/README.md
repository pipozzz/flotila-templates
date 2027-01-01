# Yamtrack

Tracker of the movies, TV shows, anime, manga, games, books and comics you watch, play and read, with a calendar, lists, imports and notifications; the admin made before the first start and sign-up closed, with a PostgreSQL database backed up daily and Redis.

Deploy it in flotila as `official:yamtrack` (or `yamtrack`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. track.example.com |
| `version` | default `0.27.0`: Tag of the ghcr.io/fuzzygrim/yamtrack image |
| `admin_user` | default `admin`: Signs in the administrator |
| `admin_password` | required, secret: Of the administrator |
| `secret` | secret, generated if empty |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in with the admin's username and password. Sign-up is closed: set REGISTRATION to True in the app's environment while others make their accounts.

See [template.yaml](template.yaml) for what it creates.
