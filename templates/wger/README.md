# wger

Workout, nutrition and weight manager with a library of exercises with pictures, routines, a training log, meal plans, measurements and phone apps; the administrator made with your password before the first start, a worker, a PostgreSQL database and files on a volume, both backed up daily. Needs flotila 0.37 or newer (shared volumes).

Deploy it in flotila as `official:wger` (or `wger`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. gym.example.com |
| `version` | default `2.7`: Tag of the wger/server image |
| `admin_email` | required: Of the administrator admin |
| `admin_password` | required, secret: Of the administrator admin |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as admin with the password. The phone apps sign in to the same address; their offline mode needs PowerSync, which is not a part of this. Nobody can sign up: add people under Gym. Ingredients are fetched from wger.de as you search or scan them; `python3 manage.py sync-ingredients` in the service server fetches all of them in several hours.

See [template.yaml](template.yaml) for what it creates.
