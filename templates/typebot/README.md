# Typebot

Chatbot builder with a visual flow editor and embeddable bots, as a builder and a viewer app on two domains, with PostgreSQL backed up daily and Valkey. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:typebot` (or `typebot`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the editor, e.g. typebot.example.com |
| `viewer_domain` | required: Public domain of the published bots, another host name, e.g. bot.example.com |
| `version` | default `latest`: Tag of the baptistearno/typebot-builder and typebot-viewer images (keep them equal) |
| `encryption_secret` | secret, generated if empty |

After the deploy: Typebot signs in by email links or OAuth, never passwords: before the first sign-in set SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD and NEXT_PUBLIC_SMTP_FROM (or GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET, callback https://<domain>/api/auth/callback/github) in the env of the builder app <name>. Then open https://<domain> and sign in; put your address in ADMIN_EMAIL (both apps) for the unlimited plan, and set DISABLE_SIGNUP=true once everyone has an account. Published bots answer at https://<viewer_domain>. File uploads in bots need S3 storage reachable from browsers (S3_* variables), which this template does not set up.

See [template.yaml](template.yaml) for what it creates.
