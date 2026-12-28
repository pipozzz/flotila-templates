# PeerTube

Federated video platform (a YouTube alternative on ActivityPub) with transcoding, PostgreSQL backed up daily, Redis, videos and config on volumes, sign-ups closed, and the root password from params.

Deploy it in flotila as `official:peertube` (or `peertube`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. video.example.com; cannot change later |
| `version` | default `v9.0.1-trixie`: Tag of the chocobozzz/peertube image |
| `admin_email` | required |
| `root_password` | required |
| `secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as root with the root password. Sign-ups are closed: create accounts under Administration > Users, or open them in Administration > Configuration. Videos are transcoded in the app, so give it CPU and memory for uploads; storage grows with every video (the data volume). The domain can never change once videos federate. Emails need PEERTUBE_SMTP_HOSTNAME, PEERTUBE_SMTP_PORT, PEERTUBE_SMTP_USERNAME, PEERTUBE_SMTP_PASSWORD and PEERTUBE_SMTP_FROM in the env.

See [template.yaml](template.yaml) for what it creates.
