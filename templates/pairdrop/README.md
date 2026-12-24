# PairDrop

Send files and text between devices in the browser, peer to peer like AirDrop, with rooms and pairing across networks; stateless.

Deploy it in flotila as `official:pairdrop` (or `pairdrop`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. drop.example.com |
| `version` | default `v1.11.2`: Tag of the ghcr.io/schlagmichdoch/pairdrop image |

After the deploy: Open https://<domain> on two devices: devices on the same network see each other, others pair with a code or join a public room. Files go directly between the browsers (WebRTC); between networks that block that, set WS_FALLBACK to true in the env so the server relays them (its bandwidth, readable by the server). Anyone who knows the address can use it: to keep it to your people, turn on Sign in with flotila in the service's Access settings.

See [template.yaml](template.yaml) for what it creates.
