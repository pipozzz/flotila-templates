# Appsmith

Low-code builder for internal tools and admin panels (a Retool alternative), the all-in-one image with its embedded MongoDB, Redis and PostgreSQL on a volume.

Deploy it in flotila as `official:appsmith` (or `appsmith`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. apps.example.com |
| `version` | default `latest`: Tag of the appsmith/appsmith-ce image |
| `encryption_password` | secret, generated if empty |
| `encryption_salt` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first account to sign up becomes the administrator. The first start takes several minutes (a loading page meanwhile). Email (invitations, password resets) is set up in Admin settings → Email. The embedded MongoDB needs a CPU with AVX.

See [template.yaml](template.yaml) for what it creates.
