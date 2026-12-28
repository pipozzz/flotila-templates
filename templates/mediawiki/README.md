# MediaWiki

The wiki engine behind Wikipedia, installed on the first start with the admin account from params, with MariaDB backed up daily, uploads on a volume and account creation closed to visitors. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:mediawiki` (or `mediawiki`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. wiki.example.com |
| `version` | default `1.45.10`: Tag of the mediawiki image |
| `site_name` | default `Wiki` |
| `admin_user` | default `Admin` |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Visitors can read and edit but not create accounts: create them under Special:CreateAccount, or change the permissions in /data/LocalSettings.php (terminal of <name>; reloaded on the next request). Extensions bundled with MediaWiki are enabled there too (wfLoadExtension).

See [template.yaml](template.yaml) for what it creates.
