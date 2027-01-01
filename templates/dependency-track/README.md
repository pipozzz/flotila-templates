# Dependency-Track

OWASP platform that takes in SBOMs of your software and tracks vulnerable, outdated and wrongly licensed components across all projects, with policies and alerts; admin password set before the first start, with a PostgreSQL database backed up daily. Needs 2 GB of memory.

Deploy it in flotila as `official:dependency-track` (or `dependency-track`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sbom.example.com |
| `version` | default `5.2.3`: Tag of the ghcr.io/dependencytrack apiserver and frontend images |
| `admin_password` | required, secret: Of the user admin |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as admin with the password you chose. Vulnerability data is downloaded in the background and the first time takes hours. Upload SBOMs in the browser, or from CI to https://<domain>/api/v1/bom with the API key of a team (Administration → Access Management → Teams).

See [template.yaml](template.yaml) for what it creates.
