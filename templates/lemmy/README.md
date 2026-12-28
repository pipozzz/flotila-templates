# Lemmy

Federated link aggregator and discussion forum (a Reddit alternative on ActivityPub), with the backend, the web UI, pict-rs for images and a small Caddy router that splits fediverse and API traffic from the UI, PostgreSQL backed up daily, and the admin account from params. Needs flotila 0.33 or newer (service addresses, config files).

Deploy it in flotila as `official:lemmy` (or `lemmy`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. lemmy.example.com; cannot change later |
| `version` | default `0.19.22`: Tag of the dessalines/lemmy and dessalines/lemmy-ui images (keep them equal) |
| `site_name` | default `Lemmy` |
| `admin_user` | default `admin` |
| `admin_password` | required |
| `pictrs_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Registration and federation are set in Admin > Settings (sign-ups need an application by default); emails need an email section in the backend's config file (service web of <name>, Config files: /config/config.hjson). The domain is part of every account's fediverse handle (@user@<domain>) and can never change.

See [template.yaml](template.yaml) for what it creates.
