# flotila templates

The official [template registry](https://flotila.dev/guide/templates#registries)
for [flotila](https://github.com/pipozzz/flotila): one-click apps with their
databases, deployed into an environment in one step. New templates land
here, without a new flotila release.

Website: browse and search the templates at
<https://pipozzz.github.io/flotila-templates/>.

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
| [Ackee](templates/ackee/) `ackee` 1.0.0 | Self-hosted, privacy-friendly web analytics without cookies (a Google Analytics alternative), with a MongoDB database backed up daily. |
| [Activepieces](templates/activepieces/) `activepieces` 1.0.0 | Workflow automation with hundreds of integrations and AI agents (a Zapier alternative), with PostgreSQL (pgvector) backed up daily and Redis for the job queue. Needs flotila 0.24.1 or newer (secret length). |
| [Actual Budget](templates/actual/) `actual` 1.0.0 | Local-first personal finance and envelope budgeting; data on a volume. |
| [Adminer](templates/adminer/) `adminer` 1.0.0 | Database management in one page for PostgreSQL, MySQL, MariaDB, SQLite and more; stateless. |
| [AdventureLog](templates/adventurelog/) `adventurelog` 1.0.0 | Travel log and trip planner with a world map of places you have been, collections, itineraries, checklists and photos; PostgreSQL with PostGIS and media on a volume backed up daily, admin account made on the first start and sign-up closed. |
| [AFFiNE](templates/affine/) `affine` 1.0.0 | Workspace for docs, whiteboards and databases in one (a Notion/Miro alternative) with real-time collaboration, with PostgreSQL (pgvector) backed up daily, Redis, and its uploaded files and key on volumes backed up daily. |
| [Akaunting](templates/akaunting/) `akaunting` 1.0.0 | Online accounting for small businesses (invoices, bills, banking, reports), installed on the first start with the company and admin from params, with MariaDB backed up daily and settings and uploads on a volume. Needs flotila 0.36 or newer (entrypoint). |
| [Apache Answer](templates/answer/) `answer` 1.0.0 | Q&A platform for communities and teams (like Stack Overflow) with tags, votes, reputation and plugins, installed on first start with PostgreSQL backed up daily. |
| [Apache Superset](templates/superset/) `superset` 1.0.0 | Data exploration and dashboards over SQL databases, with a chart builder, a SQL editor, and roles; the admin made before the first start, with a PostgreSQL database backed up daily. |
| [Apprise API](templates/apprise-api/) `apprise-api` 1.0.0 | One HTTP API that sends notifications to over 100 services (email, Slack, Telegram, ntfy, ...), behind a password at the edge, saved configurations on a volume. Needs flotila 0.32 or newer (basic auth from a template). |
| [Appsmith](templates/appsmith/) `appsmith` 1.0.0 | Low-code builder for internal tools and admin panels (a Retool alternative), the all-in-one image with its embedded MongoDB, Redis and PostgreSQL on a volume. |
| [Audiobookshelf](templates/audiobookshelf/) `audiobookshelf` 1.0.0 | Audiobook and podcast server with progress sync and mobile apps; library, metadata and media on volumes. |
| [authentik](templates/authentik/) `authentik` 1.0.0 | Identity provider with single sign-on (OAuth2/OpenID Connect, SAML, LDAP, proxy), a server and a worker, with a PostgreSQL database backed up daily. |
| [Baby Buddy](templates/baby-buddy/) `baby-buddy` 1.0.0 | Keeps track of a baby's feedings, sleep, diaper changes, tummy time, weight and temperature, with timers, charts and an API; the admin made before the first start, with PostgreSQL and the photos on a volume. |
| [Bar Assistant](templates/bar-assistant/) `bar-assistant` 1.0.0 | Cocktail recipes and your home bar with the Salt Rim web app, what you can make from the bottles on the shelf, shopping lists, ratings, menus and import from recipe pages; the first account made before the start, a Meilisearch for the search and files on a volume backed up daily. Needs flotila 0.33 or newer (service addresses, config files). |
| [Beaver Habits](templates/beaver-habits/) `beaver-habits` 1.0.0 | Habit tracker without goals, with streaks, notes and a calendar for each habit, on the phone and the computer; the account made before the first start, everything on a volume backed up daily. |
| [BentoPDF](templates/bentopdf/) `bentopdf` 1.0.0 | PDF toolkit that works entirely in the browser (merge, split, compress, convert, edit, sign); files never leave your computer, nothing to store. |
| [Beszel](templates/beszel/) `beszel` 1.0.0 | Lightweight server monitoring hub with CPU, memory, disk, network and Docker stats, history and alerts from agents on your hosts; its PocketBase data on a volume backed up daily. |
| [BookOrbit](templates/bookorbit/) `bookorbit` 1.0.0 | Library for ebooks, comics and audiobooks with a reader and player in the browser, metadata search, reading progress and sync with Kobo, KOReader and OPDS apps, with a PostgreSQL database and the books on a volume, both backed up daily. |
| [BookStack](templates/bookstack/) `bookstack` 1.0.0 | Wiki organised as shelves, books, chapters and pages, with a MariaDB database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Browserless](templates/browserless/) `browserless` 1.0.0 | Headless Chromium as a service for Puppeteer and Playwright, with an API for screenshots, PDFs and page content, protected by a token; keeps nothing. Needs flotila 0.36 or newer. |
| [Budibase](templates/budibase/) `budibase` 1.0.0 | Low-code platform for internal apps, forms and automations, the single image with its embedded CouchDB, Redis and MinIO on a volume. |
| [Bugsink](templates/bugsink/) `bugsink` 1.0.0 | Lightweight error tracking compatible with the Sentry SDKs, with issues, stack traces and alerts, PostgreSQL backed up daily and the admin account from params. |
| [ByteStash](templates/bytestash/) `bytestash` 1.0.0 | Store for your code snippets with search, categories, syntax highlighting and sharing by link; admin account made on the first start and sign-up closed, SQLite on a volume backed up daily. |
| [Cal.com](templates/calcom/) `calcom` 1.0.0 | Scheduling platform (a Calendly alternative) with booking pages, event types, availability and calendar integrations, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Calibre-Web](templates/calibre-web/) `calibre-web` 1.0.0 | Web app for browsing, reading and downloading e-books from a Calibre library, with OPDS and Kobo sync; the library and its settings on volumes backed up daily. Needs flotila 0.13 or newer (config files). |
| [Cap](templates/cap/) `cap` 1.0.0 | CAPTCHA you host yourself, a light and private replacement for reCAPTCHA, hCaptcha and Turnstile; browsers solve a small proof of work, and a dashboard manages the sites' keys, rules and statistics, with Valkey and the statistics on a volume, both backed up daily. |
| [changedetection.io](templates/changedetection/) `changedetection` 1.0.0 | Watches web pages for changes and notifies you (price drops, restocks, updates); behind flotila sign-in, data on a volume. |
| [ChartDB](templates/chartdb/) `chartdb` 1.0.0 | Database diagram editor that draws a schema from one query's result, edits it visually and exports it as DDL of another database; the diagrams stay in each visitor's browser and nothing is stored on the server. |
| [Chatwoot](templates/chatwoot/) `chatwoot` 1.0.0 | Customer support inbox for live chat, email and social channels (an Intercom/Zendesk alternative), a web service and a worker, with PostgreSQL (pgvector) backed up daily, Redis and S3 storage for attachments. |
| [Checkmate](templates/checkmate/) `checkmate` 1.0.0 | Monitoring of websites, page speed, servers, ports, game servers and Docker containers with incidents, alerts to chat and email, maintenance windows and public status pages, with a MongoDB database backed up daily. |
| [CloudBeaver](templates/cloudbeaver/) `cloudbeaver` 1.0.0 | Database manager in the browser by the makers of DBeaver, for PostgreSQL, MySQL, MariaDB, SQLite, ClickHouse and many more, with users, teams and an SQL editor; admin account from params, settings on a volume backed up daily. |
| [Cloudreve](templates/cloudreve/) `cloudreve` 1.0.0 | File sharing and storage for teams with previews, online editing, share links, WebDAV and offline downloads, keeping files on a volume or in S3; admin account made on the first start and sign-up closed, with a PostgreSQL database, both backed up daily. |
| [code-server](templates/code-server/) `code-server` 1.0.0 | VS Code in the browser, behind a password, with the home directory (projects, settings, extensions) on a volume. |
| [CommaFeed](templates/commafeed/) `commafeed` 1.0.0 | Google Reader inspired feed reader with a Fever API for mobile apps, with a PostgreSQL database backed up daily. |
| [ConvertX](templates/convertx/) `convertx` 1.0.0 | Online converter for more than a thousand formats of images, video, audio, documents and e-books that runs on your server; the account made on the first start and sign-up closed. |
| [copyparty](templates/copyparty/) `copyparty` 1.0.0 | File server in the browser with fast resumable uploads, previews, a music player, search, links for sharing and WebDAV; closed to everyone but the account from the params, files on a volume backed up daily. |
| [CouchDB](templates/couchdb/) `couchdb` 1.0.0 | Document database with an HTTP API and replication, set up so that Obsidian can keep its vaults in sync through it with the Self-hosted LiveSync plugin; every request needs the password, the data is backed up daily. |
| [CyberChef](templates/cyberchef/) `cyberchef` 1.0.0 | The "Cyber Swiss Army Knife" for encoding, decoding, encryption, compression and data analysis in the browser; static, stateless. |
| [Dagu](templates/dagu/) `dagu` 1.0.0 | Workflow scheduler, a visual replacement for cron, with steps written in YAML, retries, run history and logs in the browser; the administrator made on the first start, workflows and history on a volume backed up daily. |
| [Dashy](templates/dashy/) `dashy` 1.0.0 | Customizable start page for your apps and links with status checks, widgets, themes and an editor in the browser, behind a password; its configuration on a volume backed up daily. |
| [Databasus](templates/databasus/) `databasus` 1.0.0 | Scheduled backups of PostgreSQL, MySQL, MariaDB and MongoDB databases to local disk, S3, Google Drive, SFTP and more, with encryption, retention, restore checks and notifications; the admin made on the first start, with its settings and local backups on a volume. |
| [Dawarich](templates/dawarich/) `dawarich` 1.0.0 | Your own location history (an alternative to Google Timeline) with maps, trips, visits and statistics from the phone apps, OwnTracks, Overland or a Google export; PostgreSQL with PostGIS and imports on a volume backed up daily, admin account made on the first start. |
| [DbGate](templates/dbgate/) `dbgate` 1.0.0 | Database manager in the browser for PostgreSQL, MySQL, MariaDB, MongoDB, Redis, SQLite, ClickHouse and more, with a query editor, charts and import and export; behind its own sign-in, connections on a volume backed up daily. |
| [Dependency-Track](templates/dependency-track/) `dependency-track` 1.0.0 | OWASP platform that takes in SBOMs of your software and tracks vulnerable, outdated and wrongly licensed components across all projects, with policies and alerts; admin password set before the first start, with a PostgreSQL database backed up daily. Needs 2 GB of memory. |
| [Directus](templates/directus/) `directus` 1.0.0 | Headless CMS and instant REST/GraphQL API over a PostgreSQL database backed up daily; uploads on a volume. |
| [Docmost](templates/docmost/) `docmost` 1.0.0 | Collaborative wiki and documentation (a Confluence/Notion alternative), with PostgreSQL backed up daily and Redis; files on a volume. |
| [Documenso](templates/documenso/) `documenso` 1.0.0 | Document signing platform (a DocuSign alternative) for sending PDFs to sign, with a PostgreSQL database backed up daily and the signing certificate on a volume. |
| [DocuSeal](templates/docuseal/) `docuseal` 1.0.0 | Document signing (a DocuSign alternative) with a PostgreSQL database backed up daily; documents on a volume. |
| [DokuWiki](templates/dokuwiki/) `dokuwiki` 1.0.0 | Simple wiki that needs no database, with page history, access control and many plugins; pages, media and settings on a volume backed up daily. |
| [Dolibarr](templates/dolibarr/) `dolibarr` 1.0.0 | ERP and CRM for small businesses (contacts, quotes, invoices, orders, stock, projects, HR, accounting), with a MariaDB database backed up daily; documents and custom modules on volumes. Needs flotila 0.11 or newer (start order). |
| [Donetick](templates/donetick/) `donetick` 1.0.0 | Chores and tasks of a household, with schedules that adapt, assignees who take turns, points, labels and reminders; the first account made by the first start and sign-up closed. |
| [draw.io](templates/drawio/) `drawio` 1.0.0 | Diagram editor for flowcharts, network and UML diagrams (diagrams.net); stateless, diagrams are saved to your device or cloud storage. |
| [Drupal](templates/drupal/) `drupal` 1.0.0 | Content management framework for websites with a module and theme ecosystem, with a PostgreSQL database backed up daily; sites, modules and themes on a volume backed up daily. |
| [Easy!Appointments](templates/easyappointments/) `easyappointments` 1.0.0 | Appointment booking for a business, with services, providers, working plans, a public booking page and Google and CalDAV calendar sync; installed with your admin account before the first start, with MySQL backed up daily. |
| [Element Web](templates/element-web/) `element-web` 1.0.0 | Matrix chat client in the browser, a static site pointed at your homeserver (e.g. one from the synapse template); no database or volume. Needs flotila 0.13 or newer (config files). |
| [Enclosed](templates/enclosed/) `enclosed` 1.0.0 | Send private notes and files that are encrypted in the browser, with a password, an expiry time and delete after reading; only you can write them, whoever has the link can read. Needs flotila 0.33 or newer (sidecars). |
| [Endurain](templates/endurain/) `endurain` 1.0.0 | Your own Strava, with activities from GPX, TCX and FIT files, maps, charts, gear, goals, weight and sleep, and followers; the administrator made before the first start, files on a volume backed up daily, a PostgreSQL database. |
| [EspoCRM](templates/espocrm/) `espocrm` 1.0.0 | CRM for sales and support with contacts, leads, deals, cases, calendar, email and a builder for your own fields and entities; admin account made on the first start, with a MariaDB database and files on volumes backed up daily. Needs flotila 0.37 or newer. |
| [Etherpad](templates/etherpad/) `etherpad` 1.0.0 | Real-time collaborative text editor (pads with authorship colours, chat and history), with a PostgreSQL database backed up daily. |
| [Excalidraw](templates/excalidraw/) `excalidraw` 1.0.0 | Virtual whiteboard for hand-drawn-style diagrams; static, drawings stay in the browser. |
| [ezBookkeeping](templates/ezbookkeeping/) `ezbookkeeping` 1.0.0 | Lightweight personal bookkeeping for the phone and the desktop with accounts, categories, scheduled transactions, statistics and import from banks and other apps; SQLite and pictures on a volume backed up daily, first user made on the first start and sign-up closed. |
| [Fider](templates/fider/) `fider` 1.0.0 | Feedback board where your users suggest, discuss and vote for ideas, with statuses, tags, webhooks and sign-in by email or OAuth, with PostgreSQL backed up daily. Needs an SMTP server. |
| [Firefly III](templates/firefly-iii/) `firefly-iii` 1.0.0 | Personal finance manager for budgets, accounts and transactions, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [FitTrackee](templates/fittrackee/) `fittrackee` 1.0.0 | Workout tracker for running, cycling, hiking and more, with maps, charts, records, gear and statistics from GPX, FIT, TCX and KML files or typed in; the owner made before the first start, a worker for archives and exports, a PostgreSQL database with PostGIS and files on a volume, both backed up daily. |
| [Flagsmith](templates/flagsmith/) `flagsmith` 1.0.0 | Feature flags, remote config and segments for apps and sites, with SDKs for most languages; the administrator and the organisation made before the first start, a PostgreSQL database backed up daily. |
| [Flarum](templates/flarum/) `flarum` 1.0.0 | Simple, fast discussion forum, with MariaDB backed up daily, uploads and extensions on a volume, and the admin account from params (never the image's default flarum/flarum). Needs flotila 0.36 or newer (entrypoint). |
| [flatnotes](templates/flatnotes/) `flatnotes` 1.0.0 | Simple note taking in one flat folder of Markdown files with fast search, tags and wikilinks, no database; notes on a volume backed up daily. |
| [Forgejo](templates/forgejo/) `forgejo` 1.1.0 | Community-run Git hosting (a Gitea fork) with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [FreeScout](templates/freescout/) `freescout` 1.0.0 | Help desk and shared inbox (a Help Scout/Zendesk alternative) with mailboxes, tickets and modules, installed on the first start, with a MariaDB database backed up daily; attachments and modules on a volume backed up daily. Needs flotila 0.13 or newer (health check host). |
| [FreshRSS](templates/freshrss/) `freshrss` 1.0.0 | RSS and Atom feed reader with a web UI and Fever/Google Reader APIs for mobile apps; data on a volume. |
| [Gatus](templates/gatus/) `gatus` 1.0.0 | Status page and uptime monitoring of HTTP, TCP, DNS and ICMP endpoints configured in one YAML file, with a PostgreSQL database for results backed up daily. Needs flotila 0.13 or newer (config files). |
| [Ghost](templates/ghost/) `ghost` 1.1.0 | Publishing platform (blog, newsletter) with a MySQL database backed up daily. |
| [Ghostfolio](templates/ghostfolio/) `ghostfolio` 1.0.0 | Wealth management for stocks, ETFs and crypto that tracks your portfolio's performance, with PostgreSQL backed up daily and Redis as the cache. |
| [Gitea](templates/gitea/) `gitea` 1.0.0 | Git hosting with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [Glance](templates/glance/) `glance` 1.0.0 | Self-hosted start page that puts feeds, calendars, weather, releases and service status in one dashboard, behind its own sign-in; configured in a YAML file kept by flotila. Needs flotila 0.24.1 or newer (config files, secret length). |
| [GlitchTip](templates/glitchtip/) `glitchtip` 1.0.0 | Error tracking compatible with the Sentry SDKs, plus uptime monitoring and logs, with PostgreSQL backed up daily and Redis. |
| [GLPI](templates/glpi/) `glpi` 1.0.0 | IT service management with a helpdesk, asset inventory, licenses, contracts, projects and a knowledge base, with a MariaDB database backed up daily; configuration, documents and marketplace plugins on a volume backed up daily. |
| [Gokapi](templates/gokapi/) `gokapi` 1.0.0 | File sharing where only your users upload and anyone with the link downloads, with links that expire after a number of downloads or days, file requests and an API; admin account from params, files on a volume backed up daily. |
| [Gotenberg](templates/gotenberg/) `gotenberg` 1.0.0 | Stateless API that converts HTML, Markdown, URLs and office documents to PDF with Chromium and LibreOffice, behind its own basic authentication; no database or volume. |
| [Gotify](templates/gotify/) `gotify` 1.0.0 | Self-hosted push notifications with a REST API, web UI and Android app; data on a volume. |
| [GoToSocial](templates/gotosocial/) `gotosocial` 1.0.0 | Lightweight ActivityPub server for a personal or small fediverse instance (works with Mastodon apps), with PostgreSQL backed up daily and media on a volume. |
| [Grafana](templates/grafana/) `grafana` 1.0.0 | Dashboards and alerting over your metrics, logs and databases, with a PostgreSQL database backed up daily. |
| [Gramps Web](templates/gramps-web/) `gramps-web` 1.0.0 | Family tree for the whole family, compatible with Gramps, with people, places, sources, photos, charts, a map and reports; the owner made before the first start, the tree and the photos on a volume backed up daily. |
| [Grist](templates/grist/) `grist` 1.0.0 | Spreadsheet-database hybrid with formulas in Python, forms and an API (an Airtable alternative); documents and its home database on a volume. |
| [Apache Guacamole](templates/guacamole/) `guacamole` 1.0.0 | Clientless remote desktop gateway for RDP, VNC, SSH and Telnet in the browser, with guacd, users and connections in PostgreSQL backed up daily, and the admin account from params. Needs flotila 0.33 or newer (sidecars, service addresses). |
| [GrowthBook](templates/growthbook/) `growthbook` 1.0.0 | Feature flags and A/B tests analyzed over your own data warehouse, with SDKs for many languages; the admin made before the first start, with MongoDB and uploads on a volume, both backed up daily. |
| [Hasura](templates/hasura/) `hasura` 1.0.0 | Instant GraphQL and REST APIs over a PostgreSQL database with permissions, events and actions, with the console behind an admin secret and the database backed up daily. |
| [Healthchecks](templates/healthchecks/) `healthchecks` 1.0.0 | Cron job and heartbeat monitoring that alerts when a ping does not arrive on time, with a PostgreSQL database backed up daily. |
| [HedgeDoc](templates/hedgedoc/) `hedgedoc` 1.0.0 | Collaborative Markdown editor with a PostgreSQL database backed up daily; uploads on a volume. |
| [Heimdall](templates/heimdall/) `heimdall` 1.0.0 | Application dashboard with links to your web apps and live stats from some of them; its SQLite database, icons and settings on a volume backed up daily. Needs flotila 0.13 or newer (health check host). |
| [HeyForm](templates/heyform/) `heyform` 1.0.0 | Builder of conversational forms, surveys and quizzes, with logic, themes, results and webhooks; the first account made before the first start and sign-up closed, with MongoDB and uploads on a volume, both backed up daily, and Redis. |
| [Hi.Events](templates/hi-events/) `hi-events` 1.0.0 | Event ticketing for conferences, concerts and meetups, with event pages, free and paid tickets, questions for guests, a check-in app with QR codes and a ticket widget for other sites; the admin made before the first start, with PostgreSQL and Redis. |
| [Homarr](templates/homarr/) `homarr` 1.0.0 | Customizable dashboard for your services with integrations and widgets; data on a volume. |
| [Home Assistant](templates/home-assistant/) `home-assistant` 1.0.0 | Home automation for thousands of devices and services, with dashboards, automations and the mobile apps, its configuration on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint). |
| [Homebox](templates/homebox/) `homebox` 1.0.0 | Home inventory and organization system for items, locations, warranties and maintenance with labels and QR codes, with a PostgreSQL database backed up daily and attachments on a volume. |
| [Homepage](templates/homepage/) `homepage` 1.0.0 | Fast, static application dashboard with service links, bookmarks and widgets for over 100 services, behind its own password; configured in YAML files kept by flotila. Needs flotila 0.13 or newer (config files, health check host). |
| [Homer](templates/homer/) `homer` 1.0.0 | Very light static start page for your apps and links, with search, themes and an installable web app; configured in a YAML file kept by flotila, nothing to back up. |
| [Hoppscotch](templates/hoppscotch/) `hoppscotch` 1.0.0 | API development platform (a Postman alternative) for REST, GraphQL and WebSocket requests with shared workspaces, the all-in-one image (app, admin dashboard and backend on one domain) with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Huginn](templates/huginn/) `huginn` 1.0.0 | Agents that watch websites, feeds and APIs and act on what they find (an IFTTT/Zapier alternative you host), web and job workers in one app, with a PostgreSQL database backed up daily. |
| [Infisical](templates/infisical/) `infisical` 1.0.0 | Secrets manager for teams and infrastructure (environment variables, API keys, certificates, with CLI, SDKs and integrations), with a PostgreSQL database backed up daily and Redis. Needs flotila 0.24.1 or newer (secret length). |
| [InfluxDB](templates/influxdb/) `influxdb` 1.0.0 | Time series database for metrics, sensors and events with a web UI, dashboards and tasks, set up on first start with an organization, a bucket and an admin token, data on a volume. |
| [InvenTree](templates/inventree/) `inventree` 1.0.0 | Inventory and parts management with stock locations, suppliers, purchase and sales orders, bills of materials, builds, barcodes and labels; admin account made on the first start, with PostgreSQL, Redis and files on a volume backed up daily. Needs flotila 0.37 or newer. |
| [InvoiceShelf](templates/invoiceshelf/) `invoiceshelf` 1.0.0 | Invoicing for freelancers and small businesses with estimates, payments, expenses, recurring invoices and a customer portal, with a PostgreSQL database backed up daily; files on a volume backed up daily. Needs flotila 0.13 or newer (config files). |
| [IT Tools](templates/it-tools/) `it-tools` 1.0.0 | Handy tools for developers in the browser (encoders, generators, converters); static, stateless. |
| [Jellyfin](templates/jellyfin/) `jellyfin` 1.0.0 | Media server for films, series and music; configuration, cache and media on volumes. |
| [Jenkins](templates/jenkins/) `jenkins` 1.0.0 | Automation server for CI/CD pipelines, with the setup wizard replaced by the admin account from params, the common pipeline plugins installed on the first start and the Jenkins home on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint). |
| [Joomla](templates/joomla/) `joomla` 1.0.0 | Content management system for websites with extensions and templates, installed on the first start, with a MariaDB database backed up daily; the site's files on a volume backed up daily. Needs flotila 0.11 or newer (start order). |
| [Joplin Server](templates/joplin/) `joplin` 1.0.0 | Sync server for the Joplin note-taking apps, with sharing and publishing of notes, with a PostgreSQL database backed up daily (notes and attachments are stored in it). Needs flotila 0.13 or newer (health check host). |
| [Jotty](templates/jotty/) `jotty` 1.0.0 | Notes and checklists kept as plain Markdown files, with categories, sharing, a rich editor, kanban boards and optional encryption; the admin made by the first start. |
| [JupyterLab](templates/jupyter/) `jupyter` 1.0.0 | JupyterLab notebooks with the scientific Python stack (pandas, NumPy, SciPy, matplotlib, scikit-learn), behind a token, with your work on a volume. |
| [Kanboard](templates/kanboard/) `kanboard` 1.0.0 | Simple kanban project management with swimlanes, subtasks and automatic actions, with a PostgreSQL database backed up daily; attachments and plugins on volumes. |
| [Kaneo](templates/kaneo/) `kaneo` 1.0.0 | Simple project management with boards, lists, Gantt charts, time tracking and public projects, with an API and an MCP server; the admin made before the first start and sign-up closed, with a PostgreSQL database backed up daily. |
| [Karakeep](templates/karakeep/) `karakeep` 1.0.0 | Bookmark-everything app (formerly Hoarder) for links, notes and images with full-text search, tags and lists, with Meilisearch for search; its SQLite database and crawled assets on a volume. |
| [Kavita](templates/kavita/) `kavita` 1.0.0 | Reading server for manga, comics and e-books with a web reader and OPDS; its database, settings and the library on volumes. |
| [Keila](templates/keila/) `keila` 1.0.0 | Newsletter tool with campaigns, sign-up forms, contact segments and a block editor, sending through your SMTP server, with PostgreSQL backed up daily and uploads on a volume. |
| [Kener](templates/kener/) `kener` 1.0.0 | Status page with monitors (HTTP, ping, DNS, TCP, SSL, API), incidents and maintenance windows, with PostgreSQL backed up daily and Redis. Needs flotila 0.36 or newer (entrypoint). |
| [Kestra](templates/kestra/) `kestra` 1.0.0 | Workflow orchestration with flows written in YAML, schedules, triggers and plugins, with PostgreSQL for flows and executions, backed up daily, and its file storage on a volume backed up daily. Needs flotila 0.16 or newer (sidecars). |
| [Keycloak](templates/keycloak/) `keycloak` 1.0.0 | Identity and access management (SSO with OpenID Connect and SAML) with a PostgreSQL database backed up daily. |
| [Kimai](templates/kimai/) `kimai` 1.0.0 | Time tracking for freelancers and teams with customers, projects, timesheets and invoices, with a MySQL database backed up daily; data and plugins on volumes. |
| [KitchenOwl](templates/kitchenowl/) `kitchenowl` 1.0.0 | Shared grocery lists, recipes, meal plans and household expenses with phone apps that sync in real time; account made on the first start and sign-up closed, with a PostgreSQL database and pictures on a volume backed up daily. |
| [Koel](templates/koel/) `koel` 1.0.0 | Streams your own music in the browser and in mobile apps, with playlists, podcasts, radio stations, lyrics and an equalizer, also for Subsonic players; the admin made before the first start, with PostgreSQL and the music on a volume, both backed up daily. |
| [Koillection](templates/koillection/) `koillection` 1.0.0 | Collection manager for anything you collect (books, records, games, stamps), with wishlists, loans, albums, statistics and scrapers; the admin made before the first start, with PostgreSQL and the images on a volume, both backed up daily. |
| [Komga](templates/komga/) `komga` 1.0.0 | Media server for comics, manga and e-books with a web reader, OPDS and Kobo sync; its database, settings and the library on volumes. |
| [Kroki](templates/kroki/) `kroki` 1.0.0 | One API that turns text into diagrams with PlantUML, Graphviz, D2, Structurizr, DBML, Vega, WaveDrom, TikZ and more, for wikis and documentation; keeps nothing. |
| [Kutt](templates/kutt/) `kutt` 1.0.0 | URL shortener with custom domains, link statistics, expiring and password-protected links and an API, with PostgreSQL backed up daily and Redis as its cache. |
| [Label Studio](templates/label-studio/) `label-studio` 1.0.0 | Data labeling for text, images, audio, video and time series to train and evaluate ML models, with PostgreSQL backed up daily and uploads on a volume. |
| [Langflow](templates/langflow/) `langflow` 1.0.0 | Visual builder for AI agents and RAG flows that serves them as APIs and MCP servers, with PostgreSQL backed up daily and its files on a volume. Needs flotila 0.36 or newer (entrypoint). |
| [Langfuse](templates/langfuse/) `langfuse` 1.0.0 | LLM engineering platform (traces, evaluations, prompt management) as a web app and a worker app, with PostgreSQL backed up daily, ClickHouse for traces, Valkey for the queue and S3 storage for event payloads. Needs flotila 0.35 or newer (ClickHouse's native protocol). |
| [LanguageTool](templates/languagetool/) `languagetool` 1.0.0 | Grammar and spell checker for more than 25 languages as your own HTTP API (a Grammarly alternative), for its browser extensions, editors and scripts; texts stay on your server. |
| [Leantime](templates/leantime/) `leantime` 1.0.0 | Project management for non-project managers with tasks, kanban boards, milestones, timesheets, goals and idea boards, with a PostgreSQL database backed up daily; uploaded files and plugins on volumes backed up daily. |
| [Lemmy](templates/lemmy/) `lemmy` 1.0.0 | Federated link aggregator and discussion forum (a Reddit alternative on ActivityPub), with the backend, the web UI, pict-rs for images and a small Caddy router that splits fediverse and API traffic from the UI, PostgreSQL backed up daily, and the admin account from params. Needs flotila 0.33 or newer (service addresses, config files). |
| [LibreBooking](templates/librebooking/) `librebooking` 1.0.0 | Booking of rooms, equipment and other resources, with a schedule, quotas, approvals, waiting lists and reminders; the database and the administrator made before the first start, attachments on a volume backed up daily, a MariaDB database. |
| [LibreChat](templates/librechat/) `librechat` 1.0.0 | Self-hosted AI chat for OpenAI, Anthropic, Google and other models with agents and file uploads, with MongoDB backed up daily and Meilisearch for searching conversations; uploads and images on volumes. Needs flotila 0.24.1 or newer (secret length). |
| [LibreSpeed](templates/librespeed/) `librespeed` 1.0.0 | A speed test of the connection between a browser and your server, without Flash, Java or an account; results can be kept and shared as a picture. |
| [LibreTranslate](templates/libretranslate/) `libretranslate` 1.0.0 | Machine translation of texts and documents as a web page and an HTTP API (a Google Translate alternative) that runs on your server; language models kept on a volume. |
| [LinkAce](templates/linkace/) `linkace` 1.0.0 | Bookmark archive with tags, lists, link monitoring and Wayback Machine backups, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [linkding](templates/linkding/) `linkding` 1.0.0 | Minimal bookmark manager with tags, archiving and browser extensions, with a PostgreSQL database backed up daily and favicons and previews on a volume. |
| [Linkwarden](templates/linkwarden/) `linkwarden` 1.0.0 | Bookmark manager that archives each page (screenshot, PDF, readable copy), with PostgreSQL backed up daily and Meilisearch for search; archives on a volume. |
| [listmonk](templates/listmonk/) `listmonk` 1.0.0 | Newsletter and mailing list manager with a PostgreSQL database backed up daily. |
| [LiteLLM](templates/litellm/) `litellm` 1.0.0 | OpenAI-compatible proxy in front of 100+ LLM providers with virtual keys, budgets, rate limits, spend tracking and an admin UI, with PostgreSQL backed up daily. |
| [LLDAP](templates/lldap/) `lldap` 1.0.0 | Small LDAP server with a web page for users and groups, one sign-in for the apps that speak LDAP; the administrator made on the first start, the directory on a volume backed up daily. Needs flotila 0.36 or newer (extra ports). |
| [Logto](templates/logto/) `logto` 1.0.0 | Identity and access management (an Auth0 alternative) with OpenID Connect, OAuth 2.0, social and enterprise sign-in, as the sign-in endpoint and the admin console on their own domains, with a PostgreSQL database backed up daily and Redis as the shared cache. Needs flotila 0.16 or newer (sidecars). |
| [LubeLogger](templates/lubelogger/) `lubelogger` 1.0.0 | Vehicle maintenance and fuel mileage tracker with service records, reminders, taxes and attachments; its LiteDB database, documents and keys on volumes. |
| [Lychee](templates/lychee/) `lychee` 1.0.0 | Photo management with albums, sharing, smart albums and EXIF/map views, with a PostgreSQL database backed up daily; photos on a volume backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Mailpit](templates/mailpit/) `mailpit` 1.0.0 | Email testing tool that catches every message your other apps send over SMTP and shows it in a web UI behind a password at the edge; messages kept in an rqlite store on a volume. Needs flotila 0.33 or newer (service addresses). |
| [Manyfold](templates/manyfold/) `manyfold` 1.0.0 | Library of 3D print models with previews in the browser, tags, creators and collections, search for duplicates and other problems; the admin and the library made before the first start, with PostgreSQL, Redis and the models on a volume backed up daily. |
| [Mastodon](templates/mastodon/) `mastodon` 1.0.0 | Federated social network server (the fediverse), web and Sidekiq in one app plus a streaming app, with PostgreSQL backed up daily and Redis; uploaded and cached media on a volume. |
| [Matomo](templates/matomo/) `matomo` 1.0.0 | Privacy-friendly web analytics (a Google Analytics alternative), with a MariaDB database backed up daily; its configuration on a volume. Needs flotila 0.18 or newer (database parameters). |
| [Mattermost](templates/mattermost/) `mattermost` 1.0.0 | Team chat with channels, threads, calls and integrations (a Slack alternative), with a PostgreSQL database backed up daily; files and plugins on volumes. |
| [Mautic](templates/mautic/) `mautic` 1.0.0 | Marketing automation for email campaigns, segments, landing pages, forms and lead scoring (a HubSpot alternative), with a MySQL database backed up daily and its configuration and media on volumes. Needs flotila 0.13 or newer (config files). |
| [MAZANOKE](templates/mazanoke/) `mazanoke` 1.0.0 | Image compressor and converter (JPG, PNG, WebP, HEIC, AVIF, TIFF, GIF, SVG, ICO) that works entirely in the browser; pictures never leave your computer, nothing to store. |
| [Mealie](templates/mealie/) `mealie` 1.0.0 | Recipe manager and meal planner with a PostgreSQL database backed up daily. |
| [MediaWiki](templates/mediawiki/) `mediawiki` 1.0.0 | The wiki engine behind Wikipedia, installed on the first start with the admin account from params, with MariaDB backed up daily, uploads on a volume and account creation closed to visitors. Needs flotila 0.36 or newer (entrypoint). |
| [Memos](templates/memos/) `memos` 1.0.0 | Lightweight note-taking with Markdown, tags and sharing; data on a volume. |
| [Mermaid Live Editor](templates/mermaid-live-editor/) `mermaid-live-editor` 1.0.0 | Editor for diagrams written as text (flowcharts, sequence, Gantt, class and ER diagrams) with a live preview and shareable links; static, diagrams stay in the browser. |
| [MeshCentral](templates/meshcentral/) `meshcentral` 1.0.0 | Remote management of computers through an agent (remote desktop, terminal, files, power) in the browser, with PostgreSQL backed up daily and its certificates on a volume backed up daily. |
| [Metabase](templates/metabase/) `metabase` 1.1.0 | Business intelligence: questions, dashboards and alerts over your databases, with its own PostgreSQL database backed up daily. |
| [MeTube](templates/metube/) `metube` 1.0.0 | Web interface of yt-dlp to download videos, playlists and audio from YouTube and many other sites, behind a password; downloads on a volume. |
| [MicroBin](templates/microbin/) `microbin` 1.0.0 | Tiny pastebin, file sharing and URL shortener with expiry, burn after reading and encryption; only people with the upload password can post, data on a volume backed up daily. |
| [Minecraft server](templates/minecraft/) `minecraft` 1.0.0 | Minecraft Java Edition server (vanilla, Paper, Fabric, Forge and more) on a TCP port of the edge, with a whitelist and the world on a volume backed up daily. Needs flotila 0.36 or newer (TCP ports). |
| [Miniflux](templates/miniflux/) `miniflux` 1.0.0 | Minimalist, fast feed reader with a Fever/Google Reader API for mobile apps, with a PostgreSQL database backed up daily. |
| [MLflow](templates/mlflow/) `mlflow` 1.0.0 | Tracking of machine learning experiments and LLM traces, with metrics, models and a model registry; sign-in with an admin made on the first start, a PostgreSQL database and artifacts on a volume, both backed up daily. |
| [Monica](templates/monica/) `monica` 1.0.0 | Personal relationship manager to remember contacts, conversations, reminders and important dates, a web service and a cron worker, with a MariaDB database backed up daily; uploads on a volume. Needs flotila 0.24.1 or newer (secret length). |
| [Moodist](templates/moodist/) `moodist` 1.0.0 | Ambient sounds for focus and calm (rain, cafe, nature and more) that you mix in the browser, with a timer and notepad; static, no accounts. |
| [n8n](templates/n8n/) `n8n` 1.0.0 | Workflow automation with a PostgreSQL database backed up daily. |
| [Navidrome](templates/navidrome/) `navidrome` 1.0.0 | Music streaming server compatible with Subsonic apps; library and music on volumes. |
| [NetBox](templates/netbox/) `netbox` 1.0.0 | Source of truth for networks and data centres (IPAM, DCIM, circuits, virtualization) with a REST and GraphQL API, a background worker, PostgreSQL backed up daily and Redis. |
| [Nextcloud](templates/nextcloud/) `nextcloud` 1.0.0 | Files, calendar, contacts and office in one place, with PostgreSQL backed up daily and Redis for locking and caching. |
| [Nexus Repository](templates/nexus/) `nexus` 1.0.0 | Artifact repository manager (Community Edition) for Maven, npm, PyPI, NuGet, Docker and raw files, with the admin password from params, anonymous access off and the data on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint). |
| [NocoBase](templates/nocobase/) `nocobase` 1.0.0 | No-code builder of business apps on your own data, with collections, pages and blocks, workflows, roles and permissions, plugins and AI employees; the admin set before the first start and sign-up closed, with a PostgreSQL database and uploads on a volume, both backed up daily. |
| [NocoDB](templates/nocodb/) `nocodb` 1.0.0 | Spreadsheet-style database (an Airtable alternative) with a PostgreSQL database backed up daily. |
| [Node-RED](templates/node-red/) `node-red` 1.0.0 | Low-code flow editor for wiring APIs, devices and services together, with the editor behind a sign-in; flows, credentials and installed nodes on a volume. Needs flotila 0.13 or newer (config files). |
| [NodeBB](templates/nodebb/) `nodebb` 1.0.0 | Modern real-time community forum, with PostgreSQL backed up daily, the config, build and uploads on volumes, and the admin account from params. Needs flotila 0.36 or newer (entrypoint). |
| [ntfy](templates/ntfy/) `ntfy` 1.0.0 | Push notifications to phones and desktops over plain HTTP; message cache and users on a volume. |
| [ownCloud Infinite Scale](templates/ocis/) `ocis` 1.0.0 | File sync and share platform (ownCloud's Go rewrite) with spaces, sharing, WebDAV and desktop/mobile clients; users and files on a volume backed up daily. Needs flotila 0.13 or newer (config files). |
| [Odoo](templates/odoo/) `odoo` 1.0.0 | Open source business apps (CRM, sales, invoicing, inventory, website, projects and more) in one suite, with a PostgreSQL database backed up daily and its filestore on a volume. Needs flotila 0.11 or newer (start order). |
| [Ollama](templates/ollama/) `ollama` 1.0.0 | Runs open large language models (Llama, Mistral, Gemma, Qwen and more) on the CPU behind an HTTP API, behind a password at the edge; models on a volume. Needs flotila 0.32 or newer (basic auth from a template). |
| [OmniTools](templates/omni-tools/) `omni-tools` 1.0.0 | Everyday tools in the browser for images, video, PDF, text, lists, dates and numbers; files stay on your computer, static and stateless. |
| [OneDev](templates/onedev/) `onedev` 1.0.0 | Self-hosted Git server with code search, pull requests, issues, boards, packages and CI/CD, with a PostgreSQL database backed up daily and repositories on a volume. |
| [Open WebUI](templates/open-webui/) `open-webui` 1.0.0 | Chat interface for LLMs (OpenAI-compatible APIs and Ollama); data on a volume. |
| [Opengist](templates/opengist/) `opengist` 1.0.0 | Self-hosted pastebin of gists backed by Git (a GitHub Gist alternative), with a PostgreSQL database backed up daily; the gists' repositories on a volume. |
| [OpenObserve](templates/openobserve/) `openobserve` 1.0.0 | Logs, metrics and traces in one place with OpenTelemetry, Elasticsearch-compatible ingestion, dashboards and alerts, stored compressed on a volume. |
| [OpenProject](templates/openproject/) `openproject` 1.0.0 | Project management with work packages, Gantt charts, boards, time tracking, wikis and meetings, with a PostgreSQL database backed up daily; attachments on a volume backed up daily. Needs flotila 0.24.1 or newer (start order, health check host, secret length). |
| [An Otter Wiki](templates/otterwiki/) `otterwiki` 1.0.0 | Small wiki in Markdown that keeps every page in a Git repository, with history, drafts, attachments and a page index; private by default, admin account from params, data on a volume backed up daily. |
| [Owncast](templates/owncast/) `owncast` 1.0.0 | Self-hosted live streaming with chat (a Twitch alternative); the web page at the domain and the RTMP ingest on an edge TCP port. Needs flotila 0.36 or newer (extra ports, entrypoint). |
| [PairDrop](templates/pairdrop/) `pairdrop` 1.0.0 | Send files and text between devices in the browser, peer to peer like AirDrop, with rooms and pairing across networks; stateless. |
| [Paperless-AI](templates/paperless-ai/) `paperless-ai` 1.0.0 | AI companion for Paperless-ngx that tags, titles and sorts new documents with OpenAI, Ollama or another LLM and answers questions about your archive, with its data on a volume. |
| [Paperless-ngx](templates/paperless-ngx/) `paperless-ngx` 1.0.0 | Document management with OCR and full-text search, with PostgreSQL backed up daily and Redis; documents on volumes. |
| [Papra](templates/papra/) `papra` 1.0.0 | A minimal archive for documents: upload, tag, search the text and share with your family or team. Registration is closed. |
| [Part-DB](templates/part-db/) `part-db` 1.0.0 | Inventory of electronic parts, with categories, footprints, storage places, suppliers and prices, datasheets, barcodes and bills of materials of projects; the admin made before the first start, with PostgreSQL. |
| [Passbolt CE](templates/passbolt/) `passbolt` 1.0.0 | Password manager for teams with end-to-end encryption, browser extensions and sharing, with a MariaDB database backed up daily; the server's GPG and JWT keys on volumes backed up daily. Needs flotila 0.11 or newer (start order). |
| [PeerTube](templates/peertube/) `peertube` 1.0.0 | Federated video platform (a YouTube alternative on ActivityPub) with transcoding, PostgreSQL backed up daily, Redis, videos and config on volumes, sign-ups closed, and the root password from params. |
| [Penpot](templates/penpot/) `penpot` 1.0.0 | Design and prototyping tool for teams (a Figma alternative), as a frontend, a backend and an exporter app, with PostgreSQL backed up daily, Valkey and S3 storage for assets. Needs flotila 0.33 or newer (service addresses and apply order). |
| [pgAdmin](templates/pgadmin/) `pgadmin` 1.0.0 | Web administration and query tool for PostgreSQL servers; its settings and saved servers on a volume backed up daily. |
| [PhotoPrism](templates/photoprism/) `photoprism` 1.0.0 | AI-powered photo library that indexes, tags and finds your pictures and videos, with a MariaDB database backed up daily; originals and the cache on volumes backed up daily. |
| [phpMyAdmin](templates/phpmyadmin/) `phpmyadmin` 1.0.0 | The well-known web administration of MySQL and MariaDB; sign in with a database's own credentials, stateless. |
| [Pinchflat](templates/pinchflat/) `pinchflat` 1.0.0 | Downloads YouTube channels and playlists with yt-dlp on a schedule for your media server, behind basic auth, with its settings and the downloads on volumes. |
| [Pixelfed](templates/pixelfed/) `pixelfed` 1.0.0 | Federated photo sharing (an Instagram alternative on ActivityPub), with the web app, Horizon queue worker and scheduler in one app, MariaDB backed up daily, Redis, photos on a volume, registration closed, and the admin account from params. Needs flotila 0.24.1 or newer (secret length). |
| [PLANKA](templates/planka/) `planka` 1.0.0 | Kanban boards for teams (a Trello alternative) with real-time updates, with a PostgreSQL database backed up daily; attachments on a volume. |
| [PlantUML Server](templates/plantuml/) `plantuml` 1.0.0 | Turns PlantUML text into sequence, class, component and other diagrams as PNG, SVG or text, with an editor in the browser and URLs that wikis and IDEs can use; keeps nothing. |
| [Plausible Analytics](templates/plausible/) `plausible` 1.0.0 | Privacy-friendly web analytics (Community Edition) with PostgreSQL for accounts, backed up daily, and ClickHouse for the events. |
| [Pocket ID](templates/pocket-id/) `pocket-id` 1.0.0 | Simple OpenID Connect provider that signs users in with passkeys only, with a PostgreSQL database backed up daily (uploads stored in it too). |
| [Prefect](templates/prefect/) `prefect` 1.0.0 | Workflow orchestration for Python data pipelines with schedules, retries, a UI and an API behind basic auth, with PostgreSQL backed up daily. |
| [PrivateBin](templates/privatebin/) `privatebin` 1.0.0 | Minimalist pastebin where the server has zero knowledge of the pastes (encrypted in the browser), with expiry, burn after reading and discussions; pastes on a volume. |
| [PsiTransfer](templates/psitransfer/) `psitransfer` 1.0.0 | Simple file sharing with resumable uploads of large files, password-protected expiring links and a QR code, uploads behind a password, files on a volume. |
| [Radicale](templates/radicale/) `radicale` 1.0.0 | Small CalDAV and CardDAV server for calendars, to-do lists and contacts, synced with iPhone, Android (DAVx5), Thunderbird and others; account from params, data on a volume backed up daily. |
| [Rallly](templates/rallly/) `rallly` 1.0.0 | Meeting scheduling polls (a Doodle alternative) where participants vote on dates and times, with a PostgreSQL database backed up daily and S3 storage for uploaded images. |
| [Reactive Resume](templates/reactive-resume/) `reactive-resume` 1.0.0 | Resume and cover letter builder with templates, PDF export, public links and an optional AI assistant; PostgreSQL and uploads on a volume backed up daily, first account made on the first start and sign-up closed. |
| [Readeck](templates/readeck/) `readeck` 1.0.0 | Read-it-later app that saves web pages, articles and videos for offline reading with highlights and e-book export, with a PostgreSQL database backed up daily and the saved content on a volume. |
| [Redash](templates/redash/) `redash` 1.0.0 | SQL dashboards and visualisations over many data sources, as a web server, a scheduler and a worker, with a PostgreSQL database backed up daily and Redis for the job queues. |
| [Redis Insight](templates/redisinsight/) `redisinsight` 1.0.0 | The official browser interface for Redis and Valkey, with a key browser, a command line, a workbench, a profiler and the slow log, behind a password; connections on a volume backed up daily. |
| [Redmine](templates/redmine/) `redmine` 1.0.0 | Project management and issue tracking with a PostgreSQL database backed up daily; attachments on a volume. |
| [RomM](templates/romm/) `romm` 1.0.0 | Library for your retro games that adds covers and details, plays many of them in the browser and keeps saves in sync; admin account made on the first start, with PostgreSQL, Redis and the library on a volume backed up daily. |
| [RSS-Bridge](templates/rss-bridge/) `rss-bridge` 1.0.0 | Makes RSS and Atom feeds for sites that have none (social networks, shops, video sites) with hundreds of bridges, behind a password at the edge; stateless. Needs flotila 0.32 or newer (basic auth from a template). |
| [RSSHub](templates/rsshub/) `rsshub` 1.0.0 | Generates RSS feeds for thousands of sites and services that have none, with Redis as its cache and an access key so only you can use it. |
| [SearXNG](templates/searxng/) `searxng` 1.0.0 | Privacy-respecting metasearch engine that queries many search engines without tracking; stateless. |
| [Seerr](templates/seerr/) `seerr` 1.0.0 | Media request manager for Jellyfin, Plex and Emby with Sonarr and Radarr integration (the merged Overseerr and Jellyseerr), with a PostgreSQL database backed up daily and its settings on a volume. |
| [Semaphore UI](templates/semaphore/) `semaphore` 1.0.0 | Web UI to run Ansible, Terraform/OpenTofu, PowerShell and shell tasks with schedules and access control, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [SFTPGo](templates/sftpgo/) `sftpgo` 1.0.0 | File server with SFTP, a web client, sharing links and a REST API, users and virtual folders managed in a web admin, with PostgreSQL backed up daily and the files on a volume. Needs flotila 0.36 or newer (extra ports). |
| [Shaarli](templates/shaarli/) `shaarli` 1.0.0 | Personal, fast bookmark manager with tags, notes, public or private links and RSS, without a database; set up from params, data on a volume backed up daily. |
| [Shiori](templates/shiori/) `shiori` 1.0.0 | Simple bookmark manager with offline archives of the pages, tags and a browser extension, with a PostgreSQL database backed up daily and archives and thumbnails on a volume. |
| [Shlink](templates/shlink/) `shlink` 1.0.0 | URL shortener with visit statistics and a REST API, with a PostgreSQL database backed up daily. |
| [SilverBullet](templates/silverbullet/) `silverbullet` 1.0.0 | Programmable Markdown notes and personal wiki that also works offline, with links, tasks, queries and Lua scripting; the account and first space made on the first start, notes on a volume backed up daily. |
| [SiYuan](templates/siyuan/) `siyuan` 1.0.0 | Personal knowledge base with block-level references, two-way links, databases and flashcards in a Markdown editor, used in the browser and protected by an access code; the workspace is on a volume backed up daily. |
| [Snipe-IT](templates/snipe-it/) `snipe-it` 1.0.0 | IT asset management for hardware, licenses, accessories and consumables with check-in/check-out and audits, with a MariaDB database backed up daily; uploads on a volume. Needs flotila 0.24.1 or newer (secret length). |
| [solidtime](templates/solidtime/) `solidtime` 1.0.0 | Modern open-source time tracker for freelancers and teams (projects, clients, billable rates, reports), with PostgreSQL backed up daily, the admin account from params as super admin and sign-up by invitation only. Needs flotila 0.36 or newer (entrypoint). |
| [SonarQube](templates/sonarqube/) `sonarqube` 1.0.0 | Continuous code quality and security inspection (Community Build), with PostgreSQL backed up daily and the admin password from params instead of the default admin/admin. Needs flotila 0.36 or newer (entrypoint). |
| [Speedtest Tracker](templates/speedtest-tracker/) `speedtest-tracker` 1.0.0 | Runs Ookla speed tests on a schedule and charts download, upload, ping and jitter over time, with notifications, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Stirling-PDF](templates/stirling-pdf/) `stirling-pdf` 1.0.0 | PDF toolbox in the browser (merge, split, convert, OCR, sign); stateless. |
| [Stump](templates/stump/) `stump` 1.0.0 | Server for comics, manga and books with a reader in the browser and OPDS for reading apps; the owner made before anything is served, the library and the progress on volumes backed up daily. |
| [Sure](templates/sure/) `sure` 1.0.0 | Personal finance app with accounts, budgets, investments, imports and reports, a web service and a worker with PostgreSQL backed up daily and Redis; admin account made on the first start, others join by invitation only. |
| [Synapse](templates/synapse/) `synapse` 1.0.0 | Matrix homeserver for federated chat (pair it with Element Web), with PostgreSQL backed up daily; signing key and media on a volume. Needs flotila 0.13 or newer (config files). |
| [Tandoor Recipes](templates/tandoor/) `tandoor` 1.0.0 | Recipe manager with meal planning, shopping lists and recipe import from websites, with a PostgreSQL database backed up daily; images and files on a volume. |
| [Teable](templates/teable/) `teable` 1.0.0 | No-code database with a spreadsheet interface on PostgreSQL (an Airtable alternative) with grid, form, kanban and gallery views, with PostgreSQL backed up daily, Redis and its attachments on a volume backed up daily. |
| [Termix](templates/termix/) `termix` 1.0.0 | Server management in the browser with an SSH terminal, tunnels, a remote file manager, Docker and server statistics; the admin made on the first start and sign-up closed, with its encrypted database on a volume backed up daily. |
| [TeslaMate](templates/teslamate/) `teslamate` 1.0.0 | Data logger for Tesla cars (drives, charging, efficiency, battery health) with PostgreSQL backed up daily, behind flotila's sign-in because TeslaMate has no login of its own. Needs flotila 0.23 or newer (edge sign-in). |
| [The Lounge](templates/the-lounge/) `the-lounge` 1.0.0 | IRC client in the browser that stays connected while you are away, with the history, push notifications and the same chats on the computer and the phone; the first account made before the start, history on a volume backed up daily. |
| [TimeTagger](templates/timetagger/) `timetagger` 1.0.0 | Time tracking on an interactive timeline, with tags instead of projects, targets, reports and export to CSV or PDF; one user from the form, more by the environment. |
| [Tolgee](templates/tolgee/) `tolgee` 1.0.0 | Translation management for apps and websites, with an editor, in-context translating, screenshots, imports and exports, and SDKs; the admin made on the first start and sign-up closed, with a PostgreSQL database and uploads on a volume, both backed up daily. |
| [ToolJet](templates/tooljet/) `tooljet` 1.0.0 | Low-code builder for internal tools, dashboards and workflows (a Retool alternative), with a PostgreSQL server backed up daily holding its database and the ToolJet Database. Needs flotila 0.24.1 or newer (secret length). |
| [Traccar](templates/traccar/) `traccar` 1.0.0 | GPS tracking of phones and vehicles on a map, with history, geofences, alerts and reports; admin account from params, PostgreSQL and pictures backed up daily. |
| [TREK](templates/trek/) `trek` 2.0.0 | Travel planner for groups with day plans, maps, bookings, budgets, packing lists and journals, edited together in real time; admin account made on the first start and sign-up closed, PostgreSQL and uploads on a volume backed up daily. Needs flotila 0.92 or newer. |
| [Trilium Notes](templates/trilium/) `trilium` 1.0.0 | Hierarchical note-taking for large personal knowledge bases, with scripting, sync and encryption (TriliumNext); data on a volume. |
| [Tududi](templates/tududi/) `tududi` 1.0.0 | Organizes work and life in areas, projects, tasks and notes, with recurring tasks, subtasks, a calendar and an inbox for quick thoughts; the admin made before the first start, with PostgreSQL. |
| [Tuwunel](templates/tuwunel/) `tuwunel` 1.0.0 | Fast, lightweight Matrix homeserver in Rust (successor of conduwuit) with its embedded database and media on a volume backed up daily; sign-up only with a registration token. |
| [Twenty](templates/twenty/) `twenty` 1.0.0 | Open-source CRM (a Salesforce alternative) with a server app and a worker app, with a PostgreSQL database backed up daily, Redis for the job queue and S3 storage for files. |
| [Typebot](templates/typebot/) `typebot` 1.0.0 | Chatbot builder with a visual flow editor and embeddable bots, as a builder and a viewer app on two domains, with PostgreSQL backed up daily and Valkey. Needs flotila 0.24.1 or newer (secret length). |
| [Typesense](templates/typesense/) `typesense` 1.0.0 | Fast search engine with typo tolerance, filters, facets and vector search over an HTTP API, for the search box of a site or an app; the index on a volume backed up daily. |
| [Umami](templates/umami/) `umami` 1.0.0 | Privacy-friendly web analytics with a PostgreSQL database backed up daily. |
| [Unleash](templates/unleash/) `unleash` 1.0.0 | Feature flag management with gradual rollouts, targeting and SDKs for most languages, with a PostgreSQL database backed up daily. |
| [Uptime Kuma](templates/uptime-kuma/) `uptime-kuma` 2.0.0 | Uptime monitoring and status pages; data on a volume. |
| [Vaultwarden](templates/vaultwarden/) `vaultwarden` 1.0.0 | Password manager compatible with the Bitwarden apps, with a PostgreSQL database backed up daily. |
| [Verdaccio](templates/verdaccio/) `verdaccio` 1.0.0 | Private npm registry that also caches npmjs.org, for your own packages, with packages and users on a volume. Needs flotila 0.13 or newer (config files). |
| [Vikunja](templates/vikunja/) `vikunja` 1.0.0 | To-do lists, kanban boards and projects, with a PostgreSQL database backed up daily; attachments on a volume. |
| [Wakapi](templates/wakapi/) `wakapi` 1.0.0 | Self-hosted, WakaTime-compatible backend for coding statistics from your editor's WakaTime plugin, with a PostgreSQL database backed up daily. |
| [wallabag](templates/wallabag/) `wallabag` 1.0.0 | Read-it-later app that saves web articles for reading later in the browser, e-readers and mobile apps, with a PostgreSQL database backed up daily; saved images on a volume. |
| [Wallos](templates/wallos/) `wallos` 1.0.0 | Personal subscription tracker for recurring costs with reminders, statistics and currency conversion; its SQLite database and uploaded logos on volumes backed up daily. |
| [wastebin](templates/wastebin/) `wastebin` 1.0.0 | Minimal, fast pastebin with syntax highlighting, rendered Markdown, expiry, burn after reading and encryption with a password, SQLite on a volume backed up daily. |
| [Wealthfolio](templates/wealthfolio/) `wealthfolio` 1.0.0 | Private tracker of investments and net worth, with accounts, holdings, performance, dividends, goals and CSV import; for one person, behind a password, with its database on a volume backed up daily. |
| [Web-Check](templates/web-check/) `web-check` 1.0.0 | All-in-one check of any website with its DNS, TLS, headers, redirects, trackers, open ports, technologies, screenshot and more; nothing stored, open to the project's flotila users only. |
| [WeKan](templates/wekan/) `wekan` 1.0.0 | Kanban board for teams (a Trello alternative) with swimlanes, checklists, due dates and attachments, with a MongoDB database backed up daily and its files on a volume backed up daily. |
| [wger](templates/wger/) `wger` 1.0.0 | Workout, nutrition and weight manager with a library of exercises with pictures, routines, a training log, meal plans, measurements and phone apps; the administrator made with your password before the first start, a worker, a PostgreSQL database and files on a volume, both backed up daily. Needs flotila 0.37 or newer (shared volumes). |
| [Wiki.js](templates/wikijs/) `wikijs` 1.0.0 | Wiki with a Markdown and visual editor, with a PostgreSQL database backed up daily. |
| [Windmill](templates/windmill/) `windmill` 1.0.0 | Developer platform for scripts, workflows and internal tools (Python, TypeScript, Go, Bash, SQL) with a server app and a worker app, with a PostgreSQL database backed up daily. |
| [WordPress](templates/wordpress/) `wordpress` 1.0.0 | WordPress with a MySQL database backed up daily. |
| [WriteFreely](templates/writefreely/) `writefreely` 1.0.0 | Minimalist, distraction-free blogging that federates with the fediverse (ActivityPub), with MySQL backed up daily, the admin account from params and registration closed. Needs flotila 0.36 or newer (entrypoint). |
| [Yamtrack](templates/yamtrack/) `yamtrack` 1.0.0 | Tracker of the movies, TV shows, anime, manga, games, books and comics you watch, play and read, with a calendar, lists, imports and notifications; the admin made before the first start and sign-up closed, with a PostgreSQL database backed up daily and Redis. |
| [Yopass](templates/yopass/) `yopass` 1.0.0 | Share passwords, secrets and files through one-time links that expire; encrypted in the browser, so the server never sees them, kept in Valkey until opened. |
| [YOURLS](templates/yourls/) `yourls` 1.0.0 | Your own URL shortener with click statistics, a bookmarklet, an API and plugins, with a MariaDB database backed up daily. |
| [Zammad](templates/zammad/) `zammad` 1.0.0 | Help desk that gathers email, web forms, chat and phone into tickets, with roles, macros, triggers, a knowledge base and reports; admin account made on the first deploy, with PostgreSQL (attachments included) backed up daily. Needs flotila 0.35 or newer. |
| [Zipline](templates/zipline/) `zipline` 1.0.0 | File upload and URL shortener server for ShareX, Flameshot and the browser, with embeds, folders and invites, with PostgreSQL backed up daily and S3 storage for the uploads. |
| [Zitadel](templates/zitadel/) `zitadel` 1.0.0 | Identity and access management (SSO with OpenID Connect, SAML and passkeys, multi-tenant organizations) with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length). |
| [Zulip](templates/zulip/) `zulip` 1.0.0 | Team chat organised in streams and topics (a Slack alternative), with PostgreSQL backed up daily, RabbitMQ, Redis and memcached next to the server; uploads and generated secrets on a volume. Needs flotila 0.16 or newer (sidecars). |

## Layout

```
templates/<name>/template.yaml   the template (name: <name>, version: "x.y.z")
templates/<name>/README.md       params and notes, for people browsing here
templates/<name>/CHANGELOG.md    what changed per version
index.json                       generated: name, version, path, sha256 per template
index.json.sig                   generated: ed25519 signature of index.json
site/                            the website (index.html, no build step)
site/categories.json             the category of each template
site/similar.json                groups of templates that do about the same ("Similar apps")
site/projects.json               each template's project: repository, website if GitHub's is not it
site/logos/<name>.webp           the project's logo, made by site/logo.py
site/stats.json                  generated weekly by site/stats.py: stars, license, latest release
```

Logos come mostly from [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons),
otherwise from the projects themselves. They are trademarks of their owners
and only show what a template deploys; to have one changed or removed, open
an issue.

A template is a fragment of a `flotila.yaml` environment with `${param}`
placeholders (`${name}` is the instance name); see
[Templates](https://flotila.dev/guide/templates).

## Contributing

1. Add or change `templates/<name>/template.yaml`. Bump its `version`
   (quoted) with every change and add a line to its `CHANGELOG.md`.
2. Check it locally: `flotila templates index -dir .` validates every
   template like the server does (params, placeholders, a sample
   expansion). Do not commit the resulting `index.json`.
3. For the website add the template to `site/categories.json` and
   `site/projects.json`, and a logo if the project has one:
   `python3 site/logo.py <name> <png or webp>`. When another template does
   about the same, put them in one group of `site/similar.json`.
4. Open a pull request. CI runs the same check; after the merge it
   rebuilds `index.json`, signs it with the registry key (the
   `INDEX_SIGNING_KEY` secret) and commits both files.

Only `index.json` decides what flotila installs: it holds each file's
sha256, so a template changed without a new signed index is not picked up.
