# The Lounge

IRC client in the browser that stays connected while you are away, with the history, push notifications and the same chats on the computer and the phone; the first account made before the start, history on a volume backed up daily.

Deploy it in flotila as `official:the-lounge` (or `the-lounge`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. irc.example.com |
| `version` | default `4.5.2`: Tag of the thelounge/thelounge image |
| `admin_user` | default `admin`: Of the first account |
| `admin_password` | required, secret: Of the first account |

After the deploy: Open https://<domain>, sign in with the user name and password and add an IRC network. Nobody can sign up: add people with `flotila exec <app> -- thelounge add NAME`. The settings are in config.js on the volume.

See [template.yaml](template.yaml) for what it creates.
