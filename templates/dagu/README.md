# Dagu

Workflow scheduler, a visual replacement for cron, with steps written in YAML, retries, run history and logs in the browser; the administrator made on the first start, workflows and history on a volume backed up daily.

Deploy it in flotila as `official:dagu` (or `dagu`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. jobs.example.com |
| `version` | default `2.32.3`: Tag of the dagucloud/dagu image |
| `admin_user` | default `admin`: Of the administrator |
| `admin_password` | required, secret: Of the administrator |
| `timezone` | default `UTC`: Of the schedules, e.g. Europe/Berlin |
| `token_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. Workflows run inside this container, which has sh, bash, curl and Python; a step may also connect to a server over SSH or call an HTTP address. Anyone who may edit workflows may run commands here: add people with the role they need under Users.

See [template.yaml](template.yaml) for what it creates.
