# GoToSocial

Lightweight ActivityPub server for a personal or small fediverse instance (works with Mastodon apps), with PostgreSQL backed up daily and media on a volume.

Deploy it in flotila as `official:gotosocial` (or `gotosocial`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the instance, e.g. social.example.com; cannot change later |
| `version` | default `latest`: Tag of the superseriousbusiness/gotosocial image |

After the deploy: The domain cannot change later. Create your account in the app's terminal: /gotosocial/gotosocial admin account create --username you --email you@example.com --password '...', then /gotosocial/gotosocial admin account promote --username you, and redeploy. Sign in with any Mastodon client or at https://<domain>/settings. Sign-up stays closed.

See [template.yaml](template.yaml) for what it creates.
