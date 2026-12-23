# Odoo

Open source business apps (CRM, sales, invoicing, inventory, website, projects and more) in one suite, with a PostgreSQL database backed up daily and its filestore on a volume. Needs flotila 0.11 or newer (start order).

Deploy it in flotila as `official:odoo` (or `odoo`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. erp.example.com |
| `version` | default `19.0`: Tag of the odoo image (a major version such as 19.0; a database is not upgraded to a newer major on its own) |
| `admin_password` | required: Password of the admin user, set when the database is created |

After the deploy: Open https://<domain> and sign in as admin with the admin password you chose; change the login to your email in Preferences. Install apps from the Apps menu. The database is created on the first start (a few minutes). Outgoing mail is set up in Settings → Technical → Outgoing Mail Servers.

See [template.yaml](template.yaml) for what it creates.
