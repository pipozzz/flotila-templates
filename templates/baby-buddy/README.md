# Baby Buddy

Keeps track of a baby's feedings, sleep, diaper changes, tummy time, weight and temperature, with timers, charts and an API; the admin made before the first start, with PostgreSQL and the photos on a volume.

Deploy it in flotila as `official:baby-buddy` (or `baby-buddy`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. baby.example.com |
| `version` | default `2.11.0`: Tag of the lscr.io/linuxserver/babybuddy image |
| `admin_user` | default `admin`: Of the admin account |
| `admin_password` | required, secret: Anything but "admin" |
| `timezone` | default `UTC`: E.g. Europe/Bratislava; each user can have their own |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password, then add a child. Nobody can sign up: add the other caregivers under the user menu > Users. A photo opens without signing in for whoever knows its (random) address.

See [template.yaml](template.yaml) for what it creates.
