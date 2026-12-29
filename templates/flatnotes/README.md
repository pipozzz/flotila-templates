# flatnotes

Simple note taking in one flat folder of Markdown files with fast search, tags and wikilinks, no database; notes on a volume backed up daily.

Deploy it in flotila as `official:flatnotes` (or `flatnotes`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `v5.5.5`: Tag of the dullage/flatnotes image |
| `admin_user` | default `admin` |
| `password` | required |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Each note is a Markdown file in /data.

See [template.yaml](template.yaml) for what it creates.
