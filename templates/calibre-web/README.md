# Calibre-Web

Web app for browsing, reading and downloading e-books from a Calibre library, with OPDS and Kobo sync; the library and its settings on volumes backed up daily. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:calibre-web` (or `calibre-web`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. books.example.com |
| `version` | default `latest`: Tag of the lscr.io/linuxserver/calibre-web image |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in as admin with the password admin123, then change it right away (Admin → Edit user). The first start puts an empty Calibre library on the books volume, so you can upload books in the web UI; to use an existing library instead, copy its folder (metadata.db and the author folders) onto the books volume with flotila cp before adding books. E-book conversion needs Calibre's tools: set DOCKER_MODS=linuxserver/mods:universal-calibre in the env (x86-64 only, downloaded at each start).

See [template.yaml](template.yaml) for what it creates.
