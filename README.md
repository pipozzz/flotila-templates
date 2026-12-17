# flotila templates

The official [template registry](https://flotila.dev/guide/templates#registries)
for [flotila](https://github.com/pipozzz/flotila): one-click apps with their
databases, deployed into an environment in one step. New templates land
here, without a new flotila release.

## Use it

In flotila, **Templates → Registries → Add registry**:

| Field | Value |
|---|---|
| Name | `official` |
| URL | `https://github.com/pipozzz/flotila-templates` |
| Ref | `main` (or a tag/commit to pin it) |
| Public key | `qhGru9XXLsTEfC0nfHoO2oM6Dyjyk4pvogNY3nQ5iTc=` |

or with the API:

```
PUT /api/template-registries/official
{"url": "https://github.com/pipozzz/flotila-templates", "ref": "main",
 "public_key": "qhGru9XXLsTEfC0nfHoO2oM6Dyjyk4pvogNY3nQ5iTc="}
```

Deploy a template as `official:<name>`. A registry template replaces the
built-in one of the same name; flotila's built-in templates stay as the
offline fallback.

## Templates

| Template | What it deploys |
|---|---|
| [Ghost](templates/ghost/) `ghost` 1.0.0 | Publishing platform (blog, newsletter) with a MySQL database backed up daily. |
| [n8n](templates/n8n/) `n8n` 1.0.0 | Workflow automation with a PostgreSQL database backed up daily. |
| [Plausible Analytics](templates/plausible/) `plausible` 1.0.0 | Privacy-friendly web analytics (Community Edition) with PostgreSQL for accounts, backed up daily, and ClickHouse for the events. |
| [Umami](templates/umami/) `umami` 1.0.0 | Privacy-friendly web analytics with a PostgreSQL database backed up daily. |
| [Uptime Kuma](templates/uptime-kuma/) `uptime-kuma` 1.0.0 | Uptime monitoring and status pages; data on a volume. |
| [WordPress](templates/wordpress/) `wordpress` 1.0.0 | WordPress with a MySQL database backed up daily. |

## Layout

```
templates/<name>/template.yaml   the template (name: <name>, version: "x.y.z")
templates/<name>/README.md       params and notes, for people browsing here
templates/<name>/CHANGELOG.md    what changed per version
index.json                       generated: name, version, path, sha256 per template
index.json.sig                   generated: ed25519 signature of index.json
```

A template is a fragment of a `flotila.yaml` environment with `${param}`
placeholders (`${name}` is the instance name); see
[Templates](https://flotila.dev/guide/templates).

## Contributing

1. Add or change `templates/<name>/template.yaml`. Bump its `version`
   (quoted) with every change and add a line to its `CHANGELOG.md`.
2. Check it locally: `flotila templates index -dir .` validates every
   template like the server does (params, placeholders, a sample
   expansion). Do not commit the resulting `index.json`.
3. Open a pull request. CI runs the same check; after the merge it
   rebuilds `index.json`, signs it with the registry key (the
   `INDEX_SIGNING_KEY` secret) and commits both files.

Only `index.json` decides what flotila installs: it holds each file's
sha256, so a template changed without a new signed index is not picked up.
