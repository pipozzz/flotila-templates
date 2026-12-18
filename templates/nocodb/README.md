# NocoDB

Spreadsheet-style database (an Airtable alternative) with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:nocodb` (or `nocodb`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. nocodb.example.com |
| `version` | default `latest`: Tag of the nocodb/nocodb image |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> to create the first (super admin) account.

See [template.yaml](template.yaml) for what it creates.
