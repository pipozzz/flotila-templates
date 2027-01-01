# TREK

Travel planner for groups with day plans, maps, bookings, budgets, packing lists and journals, edited together in real time; admin account made on the first start and sign-up closed, PostgreSQL and uploads on a volume backed up daily. Needs flotila 0.92 or newer.

Deploy it in flotila as `official:trek` (or `trek`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. trips.example.com |
| `version` | default `5.3.1`: Tag of the mauriceboe/trek image |
| `admin_email` | required: The admin signs in with it |
| `admin_password` | required |
| `timezone` | default `UTC`: For reminders and scheduled tasks, e.g. Europe/Berlin |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in with <admin_email> and the password you chose; TREK then asks for a new one. Invite people under Admin, or open sign-up in Admin → Settings. Place search, maps and routing ask TREK's public services (liketrek.com) and OpenStreetMap.

## Moving an older install to PostgreSQL

Installs of template 1.x keep their data in SQLite, and go on doing so after
the template update. To move one:

1. Back up the app (**Backups → Back up now**) and apply the template update.
2. Make a Postgres add-on in the same environment.
3. In the app's **Edit → Add-ons** link it with the variable `TREK_DB_URL` and
   the database `trek`, and save.

The next start copies everything into PostgreSQL with TREK's own command, which
checks the copy and leaves `travel.db` as it was. It takes a minute or more.
To go back, remove the link; changes made since the move are not in `travel.db`.

See [template.yaml](template.yaml) for what it creates.
