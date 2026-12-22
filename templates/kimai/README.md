# Kimai

Time tracking for freelancers and teams with customers, projects, timesheets and invoices, with a MySQL database backed up daily; data and plugins on volumes.

Deploy it in flotila as `official:kimai` (or `kimai`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. time.example.com |
| `version` | default `stable`: Tag of the kimai/kimai2 image |
| `admin_email` | required: Email of the admin user created on the first start |
| `admin_password` | required: You sign in with it (at least 8 characters) |
| `app_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as admin (or <admin_email>) with the admin password you chose. Email needs MAILER_URL and MAILER_FROM in the env.

See [template.yaml](template.yaml) for what it creates.
