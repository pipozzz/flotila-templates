# Dashy

Customizable start page for your apps and links with status checks, widgets, themes and an editor in the browser, behind a password; its configuration on a volume backed up daily.

Deploy it in flotila as `official:dashy` (or `dashy`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `4.10.11`: Tag of the lissy93/dashy image |
| `admin_user` | default `admin` |
| `password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose (the browser asks for it). Edit the page with the pencil icon and save to disk; the configuration is /app/user-data/conf.yml on the app's volume.

See [template.yaml](template.yaml) for what it creates.
