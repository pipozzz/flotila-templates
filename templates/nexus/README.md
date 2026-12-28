# Nexus Repository

Artifact repository manager (Community Edition) for Maven, npm, PyPI, NuGet, Docker and raw files, with the admin password from params, anonymous access off and the data on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:nexus` (or `nexus`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. nexus.example.com |
| `version` | default `3.99.3`: Tag of the sonatype/nexus3 image |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as admin with the admin password; accept the Community Edition terms when asked. Anonymous access is off: clients use a user or a user token. Proxy and hosted repositories for Maven, npm and others work on this domain; a Docker registry needs its own port per repository (not set up here).

See [template.yaml](template.yaml) for what it creates.
