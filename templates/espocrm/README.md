# EspoCRM

CRM for sales and support with contacts, leads, deals, cases, calendar, email and a builder for your own fields and entities; admin account made on the first start, with a MariaDB database and files on volumes backed up daily. Needs flotila 0.37 or newer.

Deploy it in flotila as `official:espocrm` (or `espocrm`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. crm.example.com |
| `version` | default `10.1.11`: Tag of the espocrm/espocrm image |
| `admin_user` | default `admin` |
| `admin_password` | required, secret |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `language` | default `en_US`: E.g. en_US, de_DE, cs_CZ, sk_SK |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Set up outgoing mail in Administration → Outbound Emails. The daemon service runs scheduled jobs: mail fetching, reminders and workflows.

See [template.yaml](template.yaml) for what it creates.
