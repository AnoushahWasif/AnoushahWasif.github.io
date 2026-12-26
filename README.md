# AnoushahWasif.github.io

My portfolio: **[anoushahwasif.github.io](https://anoushahwasif.github.io/)**

![The top of the page: a headline, and a demo of an AI agent with its firewall on](img/share.png)

Plain HTML and CSS, with a few lines of JavaScript for the project filter and the Dark button. No framework, cookies or outside requests. Without JavaScript the page shows every project, in light colours.

## Changing it

All the text is in `data.mjs`: projects, work, skills, education, certifications and links. To add a project, add one entry to `projects`. The comment at the top of the file explains the fields.

A project can also have its own page, like [Agent Firewall](https://anoushahwasif.github.io/projects/agent-firewall.html). Its text is in `pages.mjs`, under the repo name.

```
node build.mjs           # writes index.html and projects/*.html
node check.mjs           # pages are up to date, files, ids, image descriptions, assetlinks.json
node check.mjs --links   # also opens every outside link
```

The project pictures are drawn as SVG in `visuals.mjs`, one per repo name. A project can use a WebP from `img/` instead. The numbers come from each project's README and reports.

GitHub Pages publishes `main` as it is, so commit the built pages too. CI fails if they don't match `data.mjs` and `pages.mjs`.

## Don't move `.well-known/assetlinks.json`

It lets the [Two Pots](https://github.com/AnoushahWasif/two-pots) Android app open its page full screen. Android only looks for it at the root of the site, so it can't live in that repo.

## License

Code: [MIT](LICENSE). Fonts: Bricolage Grotesque, Hanken Grotesk and Geist Mono, under the SIL Open Font License (texts in `fonts/`).
