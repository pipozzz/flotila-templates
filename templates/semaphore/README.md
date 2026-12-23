# Semaphore UI

Web UI to run Ansible, Terraform/OpenTofu, PowerShell and shell tasks with schedules and access control, with a PostgreSQL database backed up daily. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:semaphore` (or `semaphore`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. semaphore.example.com |
| `version` | default `latest`: Tag of the semaphoreui/semaphore image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |
| `admin_email` | default `admin@localhost` |
| `access_key_encryption` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Keep the access key encryption key in the app's env: it encrypts the stored credentials.

See [template.yaml](template.yaml) for what it creates.
