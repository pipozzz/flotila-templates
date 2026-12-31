<!-- Adding or changing a template? Check what applies. -->

- [ ] `templates/<name>/template.yaml`, the directory named like `name:`
- [ ] Pinned or `latest` image tag as the `version` param's default
- [ ] `version` of the template bumped (quoted) for a change
- [ ] Deployed on a flotila cluster and every app turned healthy (how?)
- [ ] `notes` say what to do after the deploy (first sign-in, admin account)

Closes #<!-- the template request, if any -->

CI checks every template with `flotila templates index`; maintainers add
the README, CHANGELOG and website lines (`site/categories.json`,
`site/projects.json`, the logo) if you leave them out.
