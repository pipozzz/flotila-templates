# ezBookkeeping

Lightweight personal bookkeeping for the phone and the desktop with accounts, categories, scheduled transactions, statistics and import from banks and other apps; SQLite and pictures on a volume backed up daily, first user made on the first start and sign-up closed.

Deploy it in flotila as `official:ezbookkeeping` (or `ezbookkeeping`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. money.example.com |
| `version` | default `2.2.0`: Tag of the mayswind/ezbookkeeping image |
| `user` | default `admin`: You sign in with it |
| `email` | required: Address of your account |
| `password` | required |
| `currency` | default `EUR`: Three-letter code, e.g. EUR |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <user> with the password you chose. To let others sign up, set EBK_USER_ENABLE_REGISTER to true in the app's env.

See [template.yaml](template.yaml) for what it creates.
