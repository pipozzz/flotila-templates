# LibreSpeed

A speed test of the connection between a browser and your server, without Flash, Java or an account; results can be kept and shared as a picture.

Deploy it in flotila as `official:librespeed` (or `librespeed`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. speed.example.com |
| `version` | default `6.3.3`: Tag of the ghcr.io/librespeed/speedtest image, without -alpine |
| `title` | default `LibreSpeed`: Heading of the page |
| `email` | required: Shown in the privacy policy for requests to delete results |
| `stats_password` | secret, generated if empty |

After the deploy: Open https://<domain> and start the test. Anyone who has the address can run it. Kept results are at https://<domain>/results/stats.php, opened with the stats password; IP addresses in them are redacted. The test measures the way through the edge nodes.

See [template.yaml](template.yaml) for what it creates.
