# Koel

Streams your own music in the browser and in mobile apps, with playlists, podcasts, radio stations, lyrics and an equalizer, also for Subsonic players; the admin made before the first start, with PostgreSQL and the music on a volume, both backed up daily.

Deploy it in flotila as `official:koel` (or `koel`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. music.example.com |
| `version` | default `10.0.0`: Tag of the phanan/koel image |
| `admin_name` | default `Admin`: Of the admin |
| `admin_email` | required: Of the admin account |
| `admin_password` | required, secret: At least 10 characters with letters and digits |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in with the email and password and upload music under Upload. Files copied into /music (flotila cp) appear after the nightly scan, or at once when you save the media path in Settings. Invite people under Users.

See [template.yaml](template.yaml) for what it creates.
