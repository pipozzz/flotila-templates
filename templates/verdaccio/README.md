# Verdaccio

Private npm registry that also caches npmjs.org, for your own packages, with packages and users on a volume. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:verdaccio` (or `verdaccio`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. npm.example.com |
| `version` | default `6`: Tag of the verdaccio/verdaccio image |

After the deploy: Run npm adduser --registry https://<domain> right away: the first user is the only one allowed (max_users: 1 in /verdaccio/conf/config.yaml, service web, Config files). Then npm publish --registry https://<domain>. Reading is open; change access in the config file to require a login.

See [template.yaml](template.yaml) for what it creates.
