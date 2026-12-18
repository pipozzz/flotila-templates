# Directus

Headless CMS and instant REST/GraphQL API over a PostgreSQL database backed up daily; uploads on a volume.

Deploy it in flotila as `official:directus` (or `directus`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. cms.example.com |
| `admin_email` | required |
| `version` | default `11`: Tag of the directus/directus image |
| `admin_password` | required: You sign in with it |
| `secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
