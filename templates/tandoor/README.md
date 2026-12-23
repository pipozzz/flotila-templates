# Tandoor Recipes

Recipe manager with meal planning, shopping lists and recipe import from websites, with a PostgreSQL database backed up daily; images and files on a volume.

Deploy it in flotila as `official:tandoor` (or `tandoor`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. recipes.example.com |
| `version` | default `latest`: Tag of the vabene1111/recipes image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the setup page creates the admin account (the first visitor does). Images and files are on the media volume.

See [template.yaml](template.yaml) for what it creates.
