# Shaarli

Personal, fast bookmark manager with tags, notes, public or private links and RSS, without a database; set up from params, data on a volume backed up daily.

Deploy it in flotila as `official:shaarli` (or `shaarli`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. links.example.com |
| `version` | default `v0.17.0`: Tag of the shaarli/shaarli image |
| `page_title` | default `Bookmarks` |
| `admin_user` | default `admin` |
| `password` | required |
| `time_zone` | default `UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Links are public unless you mark them private. The bookmarklet for the browser is under Tools; mobile apps use the REST API secret from Tools > Configure your Shaarli.

See [template.yaml](template.yaml) for what it creates.
