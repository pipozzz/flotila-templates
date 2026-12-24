# Mastodon

Federated social network server (the fediverse), web and Sidekiq in one app plus a streaming app, with PostgreSQL backed up daily and Redis; uploaded and cached media on a volume.

Deploy it in flotila as `official:mastodon` (or `mastodon`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain and the handle of every account, e.g. social.example.com; cannot change later |
| `version` | default `latest`: Tag of the ghcr.io/mastodon/mastodon and mastodon-streaming images (keep them equal) |
| `secret_key_base` | secret, generated if empty |
| `ar_primary_key` | secret, generated if empty |
| `ar_deterministic_key` | secret, generated if empty |
| `ar_derivation_salt` | secret, generated if empty |

After the deploy: Create the owner in the app's terminal (Shell tab of <name>, or flotila exec): bin/tootctl accounts create admin --email you@example.com --confirmed --approve --role Owner prints the password; then sign in at https://<domain>. The domain is the accounts' handle (@user@<domain>) and can never change. New sign-ups confirm their email, so set SMTP_SERVER, SMTP_PORT, SMTP_LOGIN, SMTP_PASSWORD and SMTP_FROM_ADDRESS in the env (without SMTP an admin confirms users under Moderation → Accounts). Browser push notifications need VAPID keys: run bundle exec rails mastodon:webpush:generate_vapid_key in the terminal and set VAPID_PRIVATE_KEY and VAPID_PUBLIC_KEY in the env.

See [template.yaml](template.yaml) for what it creates.
