# Gitea

Git hosting with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off).

Deploy it in flotila as `official:gitea` (or `gitea`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. git.example.com |
| `version` | default `1`: Tag of the gitea/gitea image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and register: the first account becomes the administrator. Repositories live on the data volume.

See [template.yaml](template.yaml) for what it creates.
