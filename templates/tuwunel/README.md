# Tuwunel

Fast, lightweight Matrix homeserver in Rust (successor of conduwuit) with its embedded database and media on a volume backed up daily; sign-up only with a registration token.

Deploy it in flotila as `official:tuwunel` (or `tuwunel`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Server name and public domain, e.g. matrix.example.com; cannot change later |
| `version` | default `latest`: Tag of the ghcr.io/matrix-construct/tuwunel image |
| `registration_token` | secret, generated if empty |

After the deploy: The domain is the server name in user IDs (@you:<domain>) and cannot change later. Register right away in a Matrix client (e.g. Element) against https://<domain> with the registration token (the app's env TUWUNEL_REGISTRATION_TOKEN): the first account becomes the admin. Share the token only with people you invite.

See [template.yaml](template.yaml) for what it creates.
