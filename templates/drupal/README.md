# Drupal

Content management framework for websites with a module and theme ecosystem, with a PostgreSQL database backed up daily; sites, modules and themes on a volume backed up daily.

Deploy it in flotila as `official:drupal` (or `drupal`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. www.example.com |
| `version` | default `latest`: Tag of the drupal image (an apache variant) |

After the deploy: Open https://<domain> and run the installer. In Set up database choose PostgreSQL and, under Advanced options, use the database's host, port, name, user and password (the database's page, Credentials; or env | grep DRUPAL_DB in the app's terminal). Uploads, settings.php, contributed modules and themes are on the data volume, backed up daily; modules that need extra Composer libraries need your own image.

See [template.yaml](template.yaml) for what it creates.
