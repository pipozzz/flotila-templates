# Wiki.js

Wiki with a Markdown and visual editor, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:wikijs` (or `wikijs`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wiki.example.com |
| `version` | default `2`: Tag of the ghcr.io/requarks/wiki image |

After the deploy: Open https://<domain> to create the administrator account and set the site URL to https://<domain>.

See [template.yaml](template.yaml) for what it creates.
