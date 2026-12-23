# CyberChef

The "Cyber Swiss Army Knife" for encoding, decoding, encryption, compression and data analysis in the browser; static, stateless.

Deploy it in flotila as `official:cyberchef` (or `cyberchef`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chef.example.com |
| `version` | default `latest`: Tag of the ghcr.io/gchq/cyberchef image |

After the deploy: Open https://<domain>. Everything runs in your browser: input never reaches the server.

See [template.yaml](template.yaml) for what it creates.
