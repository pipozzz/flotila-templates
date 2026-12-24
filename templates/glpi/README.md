# GLPI

IT service management with a helpdesk, asset inventory, licenses, contracts, projects and a knowledge base, with a MariaDB database backed up daily; configuration, documents and marketplace plugins on a volume backed up daily.

Deploy it in flotila as `official:glpi` (or `glpi`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. helpdesk.example.com |
| `version` | default `latest`: Tag of the glpi/glpi image |

After the deploy: Open https://<domain> and sign in as glpi / glpi, then change the passwords of the default accounts glpi, tech, normal and post-only right away (Administration, Users) or disable them. Set the URL of the application to https://<domain> in Setup, General. The first start installs the database (a few minutes). Email is set up in Setup, Notifications.

See [template.yaml](template.yaml) for what it creates.
