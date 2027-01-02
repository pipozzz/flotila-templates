# Stump

Server for comics, manga and books with a reader in the browser and OPDS for reading apps; the owner made before anything is served, the library and the progress on volumes backed up daily.

Deploy it in flotila as `official:stump` (or `stump`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. comics.example.com |
| `version` | default `0.1.16`: Tag of the aaronleopold/stump image |
| `admin_user` | default `admin`: Of the owner |
| `admin_password` | required, secret: Of the owner |

After the deploy: Open https://<domain> and sign in with the user name and password. Make a library with the path /data, then upload books into it on its Files page, or copy them with flotila cp, and scan the library. Reading apps use the address https://<domain>/opds/v1.2/catalog. Nobody can sign up: add readers under Settings > Users.

See [template.yaml](template.yaml) for what it creates.
