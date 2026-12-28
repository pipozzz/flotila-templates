# Pixelfed

Federated photo sharing (an Instagram alternative on ActivityPub), with the web app, Horizon queue worker and scheduler in one app, MariaDB backed up daily, Redis, photos on a volume, registration closed, and the admin account from params. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:pixelfed` (or `pixelfed`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. photos.example.com; cannot change later |
| `version` | default `v0.15.2`: Tag of the ghcr.io/pixelfed/pixelfed image |
| `app_name` | default `Pixelfed` |
| `admin_user` | default `admin` |
| `admin_email` | required |
| `admin_password` | required |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <admin_email> and the admin password; the admin dashboard is at https://<domain>/i/admin/dashboard. Registration is closed (OPEN_REGISTRATION): create users in the dashboard or set it to true in the env. Emails (confirmations, resets) need MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_ENCRYPTION and MAIL_FROM_ADDRESS in the env. The domain is part of every account's fediverse handle and can never change.

See [template.yaml](template.yaml) for what it creates.
