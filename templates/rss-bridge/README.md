# RSS-Bridge

Makes RSS and Atom feeds for sites that have none (social networks, shops, video sites) with hundreds of bridges, behind a password at the edge; stateless. Needs flotila 0.32 or newer (basic auth from a template).

Deploy it in flotila as `official:rss-bridge` (or `rss-bridge`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bridge.example.com |
| `version` | default `latest`: Tag of the rssbridge/rss-bridge image |
| `user` | default `rss` |
| `password` | required: The edge asks for it (8 to 72 characters) |

After the deploy: Open https://<domain> and sign in as <user> with the password you chose (the browser asks), pick a bridge and copy the feed's address. Feed readers need the user and password too: most take them in the feed's settings or as https://<user>:<password>@<domain>/... All bridges are on; RSSBRIDGE_system_enabled_bridges in the env (comma-separated names) limits them.

See [template.yaml](template.yaml) for what it creates.
