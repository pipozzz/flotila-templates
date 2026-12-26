# Minecraft server

Minecraft Java Edition server (vanilla, Paper, Fabric, Forge and more) on a TCP port of the edge, with a whitelist and the world on a volume backed up daily. Needs flotila 0.36 or newer (TCP ports).

Deploy it in flotila as `official:minecraft` (or `minecraft`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Name players connect to, e.g. mc.example.com (only for the notes; the server answers on any name) |
| `eula` | required: TRUE accepts https://aka.ms/MinecraftEULA; the server does not start otherwise |
| `whitelist` | required: Comma-separated player names allowed to join |
| `ops` | default ``: Comma-separated player names with operator rights |
| `server_type` | default `PAPER`: VANILLA, PAPER, FABRIC, FORGE, PURPUR, ... |
| `mc_version` | default `LATEST`: LATEST or a version like 1.21.4 |
| `version` | default `latest`: Tag of the itzg/minecraft-server image |
| `rcon_password` | secret, generated if empty |

After the deploy: Players connect to <domain>:<port>, the edge TCP port shown on the app page (point an A record of <domain> at the edge). Only the players in the whitelist may join (<whitelist>); change WHITELIST and OPS in the app's env and redeploy. Run server commands with rcon-cli in the app's terminal.

See [template.yaml](template.yaml) for what it creates.
