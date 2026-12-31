# AdventureLog

Travel log and trip planner with a world map of places you have been, collections, itineraries, checklists and photos; PostgreSQL with PostGIS and media on a volume backed up daily, admin account made on the first start and sign-up closed.

Deploy it in flotila as `official:adventurelog` (or `adventurelog`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. travel.example.com |
| `version` | default `v0.14.0`: Tag of the ghcr.io/seanmorley15/adventurelog image |
| `admin_user` | default `admin`: The admin signs in with it |
| `admin_email` | required: Address of the admin account |
| `admin_password` | required |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. The first start loads the countries and takes a few minutes. To let others sign up, set DISABLE_REGISTRATION to False in the app's env.

See [template.yaml](template.yaml) for what it creates.
