# Part-DB

Inventory of electronic parts, with categories, footprints, storage places, suppliers and prices, datasheets, barcodes and bills of materials of projects; the admin made before the first start, with PostgreSQL.

Deploy it in flotila as `official:part-db` (or `part-db`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. parts.example.com |
| `version` | default `v2.22.5`: Tag of the jbtronics/part-db1 image |
| `admin_password` | required, secret: Of the user admin |
| `currency` | default `EUR`: Code of the currency prices are kept in |
| `timezone` | default `UTC`: E.g. Europe/Bratislava |
| `app_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name admin and the password; Part-DB then asks for a new one. Visitors without an account can see the parts: to hide them, take the permissions of the user anonymous away (Tools > System > Users). The currency cannot be changed later.

See [template.yaml](template.yaml) for what it creates.
