# Linkwarden

Bookmark manager that archives each page (screenshot, PDF, readable copy), with PostgreSQL backed up daily and Meilisearch for search; archives on a volume.

Deploy it in flotila as `official:linkwarden` (or `linkwarden`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. links.example.com |
| `version` | default `latest`: Tag of the ghcr.io/linkwarden/linkwarden image |
| `nextauth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and register the first account.

See [template.yaml](template.yaml) for what it creates.
