# WriteFreely

Minimalist, distraction-free blogging that federates with the fediverse (ActivityPub), with MySQL backed up daily, the admin account from params and registration closed. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:writefreely` (or `writefreely`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. write.example.com |
| `version` | default `v0.17.3`: Tag of the ghcr.io/writefreely/writefreely image |
| `site_name` | default `WriteFreely` |
| `admin_user` | default `editor`: Lowercase letters, digits and hyphens; not a reserved name such as admin |
| `admin_password` | required |

After the deploy: Open https://<domain>/login and sign in as <admin_user> with the admin password. Registration is closed: invite writers or open it under Admin > Settings (saved on the volume, kept across restarts). The domain is part of every blog's fediverse handle (@blog@<domain>): pick it before publishing.

See [template.yaml](template.yaml) for what it creates.
