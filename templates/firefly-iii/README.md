# Firefly III

Personal finance manager for budgets, accounts and transactions, with a PostgreSQL database backed up daily. Needs a flotila newer than 0.23 (secret length).

Deploy it in flotila as `official:firefly-iii` (or `firefly-iii`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. money.example.com |
| `version` | default `latest`: Tag of the fireflyiii/core image |
| `owner_email` | default `owner@example.com`: Where Firefly III sends error reports |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor registers the owner account.

See [template.yaml](template.yaml) for what it creates.
