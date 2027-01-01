# Zammad

Help desk that gathers email, web forms, chat and phone into tickets, with roles, macros, triggers, a knowledge base and reports; admin account made on the first deploy, with PostgreSQL (attachments included) backed up daily. Needs flotila 0.35 or newer.

Deploy it in flotila as `official:zammad` (or `zammad`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. help.example.com |
| `version` | default `7.3.1`: Tag of the zammad/zammad-docker-compose image |
| `organization` | default `Support` |
| `admin_email` | required: You sign in with it |
| `admin_password` | required, secret: At least 10 characters with lower and upper case and a digit |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. The first deploy takes several minutes. Connect mailboxes in Settings → Channels → Email. Search runs on PostgreSQL; for large archives add Elasticsearch and set ELASTICSEARCH_ENABLED and ELASTICSEARCH_HOST.

See [template.yaml](template.yaml) for what it creates.
