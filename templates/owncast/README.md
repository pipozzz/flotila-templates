# Owncast

Self-hosted live streaming with chat (a Twitch alternative); the web page at the domain and the RTMP ingest on an edge TCP port. Needs flotila 0.36 or newer (extra ports, entrypoint).

Deploy it in flotila as `official:owncast` (or `owncast`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. live.example.com |
| `version` | default `0.3.0`: Tag of the owncast/owncast image |
| `admin_password` | secret, generated if empty |
| `stream_key` | secret, generated if empty |

After the deploy: Open https://<domain>/admin and sign in as admin with the admin password. Stream from OBS to the server rtmp://<domain>:<port>/live with the stream key, where <port> is the edge TCP port of the rtmp extra port on the app page (10000-10999). The admin password and the stream key are set on every start from the app's OWNCAST_ADMIN_PASSWORD and OWNCAST_STREAM_KEY (the key replaces Owncast's default abc123): change them there, not in the admin page.

See [template.yaml](template.yaml) for what it creates.
