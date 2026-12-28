# Akaunting

Online accounting for small businesses (invoices, bills, banking, reports), installed on the first start with the company and admin from params, with MariaDB backed up daily and settings and uploads on a volume. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:akaunting` (or `akaunting`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. books.example.com |
| `version` | default `3.3.3`: Tag of the akaunting/akaunting image |
| `company_name` | default `My Company` |
| `company_email` | required |
| `admin_email` | required |
| `admin_password` | required |
| `locale` | default `en-GB` |

After the deploy: Open https://<domain> and sign in with <admin_email> and the admin password. Invite colleagues under Settings > Users. Apps from the Akaunting app store install into the container and must be installed again after a redeploy; emails need SMTP under Settings > Email Service.

See [template.yaml](template.yaml) for what it creates.
