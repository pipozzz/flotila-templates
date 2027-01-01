# Wealthfolio

Private tracker of investments and net worth, with accounts, holdings, performance, dividends, goals and CSV import; for one person, behind a password, with its database on a volume backed up daily.

Deploy it in flotila as `official:wealthfolio` (or `wealthfolio`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wealth.example.com |
| `version` | default `3.14.1`: Tag of the wealthfolio/wealthfolio image |
| `password` | required, secret: Opens the app |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the password you chose. To change it, set WEALTHFOLIO_PASSWORD in the app's env. Market prices come from public providers such as Yahoo Finance.

See [template.yaml](template.yaml) for what it creates.
