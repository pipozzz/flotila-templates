# Passbolt CE

Password manager for teams with end-to-end encryption, browser extensions and sharing, with a MariaDB database backed up daily; the server's GPG and JWT keys on volumes backed up daily. Needs flotila 0.11 or newer (start order).

Deploy it in flotila as `official:passbolt` (or `passbolt`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. passwords.example.com |
| `version` | default `latest-ce`: Tag of the passbolt/passbolt image (a -ce tag) |

After the deploy: Create the first admin in the app's terminal: su -m -c "/usr/share/php/passbolt/bin/cake passbolt register_user -u YOUR_EMAIL -f FIRST_NAME -l LAST_NAME -r admin" -s /bin/sh www-data, then open the link it prints in a browser with the Passbolt extension. Invitations and recovery need email: set EMAIL_TRANSPORT_DEFAULT_HOST, _PORT, _USERNAME, _PASSWORD, _TLS and EMAIL_DEFAULT_FROM in the env. The first start generates the server's GPG key (a minute or two). Keep the gpg volume: without it the stored passwords cannot be read.

See [template.yaml](template.yaml) for what it creates.
