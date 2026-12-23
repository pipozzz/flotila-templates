# OneDev

Self-hosted Git server with code search, pull requests, issues, boards, packages and CI/CD, with a PostgreSQL database backed up daily and repositories on a volume.

Deploy it in flotila as `official:onedev` (or `onedev`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. git.example.com |
| `version` | default `latest`: Tag of the 1dev/server image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |
| `admin_email` | required: Email address of the admin account |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Clone over HTTPS (SSH is off). CI jobs need an executor: the server's Docker executor does not work here (no Docker socket), so add agents (Administration → Agents) on machines with Docker, or a Kubernetes executor.

See [template.yaml](template.yaml) for what it creates.
