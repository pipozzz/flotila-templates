# Jenkins

Automation server for CI/CD pipelines, with the setup wizard replaced by the admin account from params, the common pipeline plugins installed on the first start and the Jenkins home on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:jenkins` (or `jenkins`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. ci.example.com |
| `version` | default `2.580.3-lts-jdk21`: Tag of the jenkins/jenkins image (an LTS tag) |
| `admin_user` | default `admin` |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Signed-in users can do everything and anonymous visitors nothing; finer roles come with the Matrix Authorization plugin (installed) under Manage Jenkins > Security. Builds run on the built-in node, inside the Jenkins container (no Docker): connect agents for bigger work under Manage Jenkins > Nodes. Add plugins under Manage Jenkins > Plugins; they stay on the volume.

See [template.yaml](template.yaml) for what it creates.
