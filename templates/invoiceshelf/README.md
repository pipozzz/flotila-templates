# InvoiceShelf

Invoicing for freelancers and small businesses with estimates, payments, expenses, recurring invoices and a customer portal, with a PostgreSQL database backed up daily; files on a volume backed up daily. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:invoiceshelf` (or `invoiceshelf`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. invoices.example.com |
| `version` | default `latest`: Tag of the invoiceshelf/invoiceshelf image |

After the deploy: Open https://<domain> right away and finish the setup wizard: in the database step choose PostgreSQL and keep the values filled in from the env (the password is the database's, on its page under Credentials, or env | grep DB_ in the app's terminal), then create the admin account and company. Mail is set up in Settings, Mail Configuration.

See [template.yaml](template.yaml) for what it creates.
