# DokuWiki

Simple wiki that needs no database, with page history, access control and many plugins; pages, media and settings on a volume backed up daily.

Deploy it in flotila as `official:dokuwiki` (or `dokuwiki`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wiki.example.com |
| `version` | default `latest`: Tag of the dokuwiki/dokuwiki image (latest = stable) |

After the deploy: Open https://<domain>/install.php right away: the installer names the wiki, sets the access policy and creates the superuser. Anyone with the address can run it until then. Install plugins and templates in Admin, Extension Manager.

See [template.yaml](template.yaml) for what it creates.
