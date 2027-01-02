# Gramps Web

Family tree for the whole family, compatible with Gramps, with people, places, sources, photos, charts, a map and reports; the owner made before the first start, the tree and the photos on a volume backed up daily.

Deploy it in flotila as `official:gramps-web` (or `gramps-web`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. family.example.com |
| `version` | default `26.12.2`: Tag of the gramps-project/grampsweb image |
| `tree` | default `Family tree`: Name of the tree |
| `admin_user` | default `owner`: Of the owner |
| `admin_password` | required, secret: Of the owner |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. To bring a tree from Gramps or another program, use Settings > Administration > Import (Gramps XML or GEDCOM). Nobody can sign up: add relatives under Settings > Users. Email needs GRAMPSWEB_EMAIL_HOST, GRAMPSWEB_EMAIL_PORT, GRAMPSWEB_EMAIL_HOST_USER, GRAMPSWEB_EMAIL_HOST_PASSWORD and GRAMPSWEB_DEFAULT_FROM_EMAIL in the app's environment.

See [template.yaml](template.yaml) for what it creates.
