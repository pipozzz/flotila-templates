# Homer

Very light static start page for your apps and links, with search, themes and an installable web app; configured in a YAML file kept by flotila, nothing to back up.

Deploy it in flotila as `official:homer` (or `homer`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `v26.12.3`: Tag of the b4bz/homer image |
| `page_title` | default `Dashboard` |

After the deploy: Open https://<domain>. The page is the config file /www/assets/config.yml (service web, Config files): saving it redeploys Homer. The options are described at https://github.com/homer-dashboard/homer/blob/main/docs/configuration.md. Anyone with the address sees the page: turn on Sign in with flotila or a password in the service's Access settings to keep it private, and put no secrets in the file.

See [template.yaml](template.yaml) for what it creates.
