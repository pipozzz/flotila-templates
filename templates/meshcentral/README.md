# MeshCentral

Remote management of computers through an agent (remote desktop, terminal, files, power) in the browser, with PostgreSQL backed up daily and its certificates on a volume backed up daily.

Deploy it in flotila as `official:meshcentral` (or `meshcentral`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. mesh.example.com; agents connect to it |
| `version` | default `latest-postgresql`: Tag of the ghcr.io/ylianst/meshcentral image (a -postgresql one) |

After the deploy: Open https://<domain> right away: the first account you create becomes the site administrator, then sign-up closes. Install agents from a device group; they connect back to https://<domain> over websockets.

See [template.yaml](template.yaml) for what it creates.
