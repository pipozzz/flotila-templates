# Hi.Events

Event ticketing for conferences, concerts and meetups, with event pages, free and paid tickets, questions for guests, a check-in app with QR codes and a ticket widget for other sites; the admin made before the first start, with PostgreSQL and Redis.

Deploy it in flotila as `official:hi-events` (or `hi-events`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tickets.example.com |
| `version` | default `v2.3.0`: Tag of the daveearley/hi.events-all-in-one image |
| `admin_name` | default `Admin`: First name of the admin |
| `admin_email` | required: Of the admin account |
| `admin_password` | required, secret: At least 8 characters |
| `currency` | default `EUR`: Default currency of new events |
| `timezone` | default `UTC`: E.g. Europe/Bratislava |
| `app_key` | secret, generated if empty |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain>/auth/login and sign in with the email and password. Sign-up is closed: invite people in the account's settings. Tickets and order confirmations go by email: set MAIL_MAILER=smtp, MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_ENCRYPTION (tls) and MAIL_FROM_ADDRESS in the app's environment. Card payments need the Stripe keys VITE_STRIPE_PUBLISHABLE_KEY, STRIPE_PUBLIC_KEY, STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET there.

See [template.yaml](template.yaml) for what it creates.
