# Heimdall

Application dashboard with links to your web apps and live stats from some of them; its SQLite database, icons and settings on a volume backed up daily. Needs flotila 0.13 or newer (health check host).

Deploy it in flotila as `official:heimdall` (or `heimdall`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `latest`: Tag of the lscr.io/linuxserver/heimdall image |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain>: the dashboard opens without a password at first, so anyone with the address can change it. Right away go to Settings → Users, give the admin user a password and turn off Public front (a password is needed to view). Or put the whole site behind flotila: the service's sign_in lets in only the project's users, basic_auth asks for a shared password (both are edge settings of the web service, see the Edge guide).

See [template.yaml](template.yaml) for what it creates.
