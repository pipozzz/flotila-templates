# solidtime

Modern open-source time tracker for freelancers and teams (projects, clients, billable rates, reports), with PostgreSQL backed up daily, the admin account from params as super admin and sign-up by invitation only. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:solidtime` (or `solidtime`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. time.example.com |
| `version` | default `0.25.0`: Tag of the solidtime/solidtime image |
| `admin_name` | default `Admin` |
| `admin_email` | required |
| `admin_password` | required |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <admin_email> and the admin password; the admin panel is at https://<domain>/admin. Only invited people can sign up: invite members to your organization from Members (invitations need SMTP: MAIL_* env of <name>, e.g. MAIL_MAILER=smtp, MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_FROM_ADDRESS). PDF reports need a Gotenberg service in GOTENBERG_URL.

See [template.yaml](template.yaml) for what it creates.
