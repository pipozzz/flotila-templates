# FreeScout

Help desk and shared inbox (a Help Scout/Zendesk alternative) with mailboxes, tickets and modules, installed on the first start, with a MariaDB database backed up daily; attachments and modules on a volume backed up daily. Needs flotila 0.13 or newer (health check host).

Deploy it in flotila as `official:freescout` (or `freescout`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. help.example.com |
| `version` | default `latest`: Tag of the nfrastack/freescout image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required: You sign in with it |

After the deploy: Sign in at https://<domain> as <admin_email> with the admin password you chose. The first start installs FreeScout (a few minutes). Connect mailboxes (IMAP/SMTP) in Manage, Mailboxes; outgoing system mail is set with FREESCOUT_MAIL_* variables in the env.

See [template.yaml](template.yaml) for what it creates.
