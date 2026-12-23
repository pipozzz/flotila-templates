# Beszel

Lightweight server monitoring hub with CPU, memory, disk, network and Docker stats, history and alerts from agents on your hosts; its PocketBase data on a volume backed up daily.

Deploy it in flotila as `official:beszel` (or `beszel`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. monitor.example.com |
| `version` | default `latest`: Tag of the henrygd/beszel image |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. Then add a system: the hub shows the command or docker-compose file that installs the agent on that host (the agent connects to https://<domain> with its token).

See [template.yaml](template.yaml) for what it creates.
