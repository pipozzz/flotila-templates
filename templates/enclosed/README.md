# Enclosed

Send private notes and files that are encrypted in the browser, with a password, an expiry time and delete after reading; only you can write them, whoever has the link can read. Needs flotila 0.33 or newer (sidecars).

Deploy it in flotila as `official:enclosed` (or `enclosed`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `1.16.1`: Tag of the corentinth/enclosed image, without -rootless |
| `email` | required: Signs in to write notes |
| `password` | required, secret: At most 72 characters |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in with the email and password and write a note; the link opens it without an account. Notes that expired are deleted every hour. For more people set MORE_USERS in the app's environment: email:bcrypt-hash pairs separated by commas (docs.enclosed.cc has a generator).

See [template.yaml](template.yaml) for what it creates.
