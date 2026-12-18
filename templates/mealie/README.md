# Mealie

Recipe manager and meal planner with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:mealie` (or `mealie`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. recipes.example.com |
| `version` | default `latest`: Tag of the ghcr.io/mealie-recipes/mealie image |
| `signup` | default `false`: true or false |

After the deploy: Open https://<domain> and sign in as changeme@example.com / MyPassword, then change the email and password.

See [template.yaml](template.yaml) for what it creates.
