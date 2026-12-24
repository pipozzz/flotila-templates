# Joomla

Content management system for websites with extensions and templates, installed on the first start, with a MariaDB database backed up daily; the site's files on a volume backed up daily. Needs flotila 0.11 or newer (start order).

Deploy it in flotila as `official:joomla` (or `joomla`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. www.example.com |
| `version` | default `latest`: Tag of the joomla image (an apache variant); only used for the first install |
| `site_name` | default `Joomla` |
| `admin_username` | default `admin` |
| `admin_password` | required: You sign in with it (at least 12 characters) |
| `admin_email` | required: The admin account's email |

After the deploy: Sign in at https://<domain>/administrator as <admin_username> with the admin password you chose. The first start installs Joomla (a minute or two). Joomla updates itself from the administrator (System, Update): the files on the volume are not replaced by a newer image. Mail is set up in System, Global Configuration, Server.

See [template.yaml](template.yaml) for what it creates.
