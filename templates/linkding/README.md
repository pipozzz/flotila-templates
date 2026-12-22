# linkding

Minimal bookmark manager with tags, archiving and browser extensions, with a PostgreSQL database backed up daily and favicons and previews on a volume.

Deploy it in flotila as `official:linkding` (or `linkding`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. links.example.com |
| `version` | default `latest`: Tag of the sissbruecker/linkding image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Install the browser extension or the bookmarklet from Settings > Integrations.

See [template.yaml](template.yaml) for what it creates.
