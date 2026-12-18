# ntfy

Push notifications to phones and desktops over plain HTTP; message cache and users on a volume.

Deploy it in flotila as `official:ntfy` (or `ntfy`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. ntfy.example.com |
| `version` | default `latest`: Tag of the binwiederhier/ntfy image |
| `default_access` | default `read-write`: read-write, read-only, write-only or deny-all |

After the deploy: Publish with curl -d hi https://<domain>/mytopic and subscribe in the ntfy app with https://<domain> as the server. Anyone may publish until you add users (ntfy user add, through flotila exec).

See [template.yaml](template.yaml) for what it creates.
