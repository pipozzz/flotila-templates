# code-server

VS Code in the browser, behind a password, with the home directory (projects, settings, extensions) on a volume.

Deploy it in flotila as `official:code-server` (or `code-server`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. code.example.com |
| `version` | default `latest`: Tag of the codercom/code-server image |
| `password` | required: You sign in with it: use a long one, the editor has a terminal |

After the deploy: Open https://<domain> and sign in with the password you chose. Only the home directory (/home/coder) survives a restart: packages installed with sudo apt are gone after one, extensions and files under the home directory stay. The terminal runs inside the container: there is no Docker.

See [template.yaml](template.yaml) for what it creates.
