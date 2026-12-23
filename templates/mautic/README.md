# Mautic

Marketing automation for email campaigns, segments, landing pages, forms and lead scoring (a HubSpot alternative), with a MySQL database backed up daily and its configuration and media on volumes. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:mautic` (or `mautic`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. marketing.example.com |
| `version` | default `latest`: Tag of the mautic/mautic image (an apache variant, e.g. 7-apache) |
| `admin_user` | default `admin` |
| `admin_email` | required: Email address of the admin account |
| `admin_password` | required: You sign in with it |
| `time_zone` | default `UTC`: PHP's time zone, e.g. Europe/Berlin |

After the deploy: Mautic installs itself on the first start (a few minutes): then open https://<domain> and sign in as <admin_user> with the admin password you chose. Set up email sending in Settings → Configuration → Email Settings. The scheduled jobs (segments, campaigns) and the queue workers run in the same container as the web server.

See [template.yaml](template.yaml) for what it creates.
