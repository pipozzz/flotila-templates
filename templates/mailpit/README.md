# Mailpit

Email testing tool that catches every message your other apps send over SMTP and shows it in a web UI behind a password at the edge; messages kept in an rqlite store on a volume. Needs flotila 0.33 or newer (service addresses).

Deploy it in flotila as `official:mailpit` (or `mailpit`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the web UI, e.g. mail.example.com |
| `version` | default `latest`: Tag of the axllent/mailpit image |
| `user` | default `mailpit` |
| `password` | required: The edge asks for it (8 to 72 characters) |
| `max_messages` | default `1000`: Older ones are deleted (0: keep all) |

After the deploy: Open https://<domain> and sign in as <user> with the password you chose (the browser asks). Other apps in the cluster send mail to the SMTP service: set their SMTP host and port with ${{<name>.smtp.HOST}} and ${{<name>.smtp.PORT}} (or ${{<name>.smtp.HOSTPORT}}), no TLS; any user and password, or none, are accepted. Nothing is delivered for real. The newest <max_messages> messages are kept; reload the page to see new ones.

See [template.yaml](template.yaml) for what it creates.
