# PhotoPrism

AI-powered photo library that indexes, tags and finds your pictures and videos, with a MariaDB database backed up daily; originals and the cache on volumes backed up daily.

Deploy it in flotila as `official:photoprism` (or `photoprism`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. photos.example.com |
| `version` | default `latest`: Tag of the photoprism/photoprism image |
| `admin_password` | required: You sign in as admin with it (8 to 72 characters) |

After the deploy: Sign in at https://<domain> as admin with the admin password you chose. Upload photos in the UI (Upload) or put them on the originals volume and run Library, Index. The first start creates the database tables (a minute or two); indexing large libraries takes a while and a lot of CPU.

See [template.yaml](template.yaml) for what it creates.
