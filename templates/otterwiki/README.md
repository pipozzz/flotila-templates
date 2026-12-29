# An Otter Wiki

Small wiki in Markdown that keeps every page in a Git repository, with history, drafts, attachments and a page index; private by default, admin account from params, data on a volume backed up daily.

Deploy it in flotila as `official:otterwiki` (or `otterwiki`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wiki.example.com |
| `version` | default `2.28.2-slim`: Tag of the redimp/otterwiki image (a -slim one) |
| `site_name` | default `Wiki` |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_email> with the password you chose. Only approved accounts read and write, and sign-up is closed: add people under Settings → User Management, or change READ_ACCESS to ANONYMOUS in the app's env for a public wiki.

See [template.yaml](template.yaml) for what it creates.
