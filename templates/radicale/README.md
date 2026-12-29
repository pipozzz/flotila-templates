# Radicale

Small CalDAV and CardDAV server for calendars, to-do lists and contacts, synced with iPhone, Android (DAVx5), Thunderbird and others; account from params, data on a volume backed up daily.

Deploy it in flotila as `official:radicale` (or `radicale`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. dav.example.com |
| `version` | default `3.9.4.0`: Tag of the tomsquest/docker-radicale image |
| `admin_user` | default `admin` |
| `password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose to create calendars and address books, then add https://<domain> as a CalDAV or CardDAV account in your devices. To add a person, run in the app's terminal: /venv/bin/python /data/adduser.py NAME PASSWORD (it also changes a password).

See [template.yaml](template.yaml) for what it creates.
