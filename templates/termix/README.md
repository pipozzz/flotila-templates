# Termix

Server management in the browser with an SSH terminal, tunnels, a remote file manager, Docker and server statistics; the admin made on the first start and sign-up closed, with its encrypted database on a volume backed up daily.

Deploy it in flotila as `official:termix` (or `termix`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. ssh.example.com |
| `version` | default `26.12.2`: Tag of the ghcr.io/termix-ssh/termix image |
| `admin_user` | default `admin`: Signs in the administrator |
| `admin_password` | required, secret: Encrypts the admin's hosts too; a forgotten one cannot be recovered |

After the deploy: Open https://<domain> and sign in with the username and password you chose, then add hosts under Hosts. Sign-up stays closed until you open it in the admin settings. Termix holds the keys to your servers: turn on two-factor sign-in in your profile.

See [template.yaml](template.yaml) for what it creates.
