# SonarQube

Continuous code quality and security inspection (Community Build), with PostgreSQL backed up daily and the admin password from params instead of the default admin/admin. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:sonarqube` (or `sonarqube`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sonar.example.com |
| `version` | default `26.12.0.136340-community`: Tag of the sonarqube image (a -community tag) |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as admin with the admin password. Create a project and a token there, then run the scanner in CI with SONAR_HOST_URL=https://<domain> and SONAR_TOKEN. Sign-in is required for everything (Administration > Configuration > Security).

See [template.yaml](template.yaml) for what it creates.
