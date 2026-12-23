# Dolibarr

ERP and CRM for small businesses (contacts, quotes, invoices, orders, stock, projects, HR, accounting), with a MariaDB database backed up daily; documents and custom modules on volumes. Needs flotila 0.11 or newer (start order).

Deploy it in flotila as `official:dolibarr` (or `dolibarr`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. erp.example.com |
| `version` | default `latest`: Tag of the dolibarr/dolibarr image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |
| `instance_id` | secret, generated if empty |
| `cron_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose, then set up your company and turn on the modules you need (Home, Setup).

See [template.yaml](template.yaml) for what it creates.
