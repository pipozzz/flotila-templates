# Flarum

Simple, fast discussion forum, with MariaDB backed up daily, uploads and extensions on a volume, and the admin account from params (never the image's default flarum/flarum). Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:flarum` (or `flarum`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. forum.example.com |
| `version` | default `2.0.2`: Tag of the crazymax/flarum image |
| `title` | default `Flarum` |
| `admin_user` | default `admin` |
| `admin_email` | required |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password; the admin panel is at https://<domain>/admin. Sign-ups are open by default: close them under Admin > Permissions (Sign up) if you want an invite-only forum. Confirmation and reset emails need SMTP under Admin > Email. Extensions: list Composer packages in /data/extensions/list (terminal of <name>) and redeploy.

See [template.yaml](template.yaml) for what it creates.
