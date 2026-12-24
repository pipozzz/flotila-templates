# Matomo

Privacy-friendly web analytics (a Google Analytics alternative), with a MariaDB database backed up daily; its configuration on a volume. Needs flotila 0.18 or newer (database parameters).

Deploy it in flotila as `official:matomo` (or `matomo`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. stats.example.com |
| `version` | default `latest`: Tag of the matomo image (the default runs Apache) |

After the deploy: Open https://<domain> right away: the installer has the database filled in (Next through the checks), then creates the superuser and the first website and gives you the tracking code. Behind the edge, add proxy_client_headers[] = HTTP_X_FORWARDED_FOR under [General] in config/config.ini.php (app terminal: /var/www/html/config) so visits record the visitor's address. Large sites should run archiving from a cron job (./console core:archive) instead of the browser.

See [template.yaml](template.yaml) for what it creates.
