# Apache Guacamole

Clientless remote desktop gateway for RDP, VNC, SSH and Telnet in the browser, with guacd, users and connections in PostgreSQL backed up daily, and the admin account from params. Needs flotila 0.33 or newer (sidecars, service addresses).

Deploy it in flotila as `official:guacamole` (or `guacamole`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. remote.example.com |
| `version` | default `1.6.0`: Tag of the guacamole/guacamole and guacamole/guacd images |
| `admin_user` | default `admin` |
| `admin_password` | required: Replaces the default guacadmin password when the database is created |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Add connections under Settings > Connections; guacd reaches the hosts from the cluster. Turn on TOTP for the admin under your profile once TOTP_ENABLED is set.

See [template.yaml](template.yaml) for what it creates.
