# Hasura

Instant GraphQL and REST APIs over a PostgreSQL database with permissions, events and actions, with the console behind an admin secret and the database backed up daily.

Deploy it in flotila as `official:hasura` (or `hasura`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. graphql.example.com |
| `version` | default `latest`: Tag of the hasura/graphql-engine image |
| `admin_secret` | secret, generated if empty |

After the deploy: Open https://<domain>/console and enter the admin secret (the app's env HASURA_GRAPHQL_ADMIN_SECRET). Track the tables of the linked database under Data, or connect more databases there.

See [template.yaml](template.yaml) for what it creates.
