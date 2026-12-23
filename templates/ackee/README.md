# Ackee

Self-hosted, privacy-friendly web analytics without cookies (a Google Analytics alternative), with a MongoDB database backed up daily.

Deploy it in flotila as `official:ackee` (or `ackee`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. analytics.example.com |
| `version` | default `latest`: Tag of the electerious/ackee image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Add a domain, then put its tracking script on your site; set ACKEE_ALLOW_ORIGIN in the app's env to the sites' origins (comma separated) so browsers may send the data.

See [template.yaml](template.yaml) for what it creates.
