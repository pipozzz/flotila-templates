# TREK

Travel planner for groups with day plans, maps, bookings, budgets, packing lists and journals, edited together in real time; admin account made on the first start and sign-up closed, SQLite and uploads on volumes backed up daily.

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

See [template.yaml](template.yaml) for what it creates.
