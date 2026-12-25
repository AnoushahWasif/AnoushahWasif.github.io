# AnoushahWasif.github.io

My portfolio: **[anoushahwasif.github.io](https://anoushahwasif.github.io/)**

One page of plain HTML and CSS, with no JavaScript, cookies or outside requests. The firewall demo at the top is two radio buttons and a CSS selector. Its steps come from test case `web-02` in [agent-firewall](https://github.com/AnoushahWasif/agent-firewall), and the numbers on the page come from each project's README.

## Changing it

Edit `index.html` or `styles.css`, then:

```
node check.mjs           # files, ids, image descriptions, assetlinks.json
node check.mjs --links   # also opens every outside link
```

GitHub Pages publishes `main` as it is. There's no build step.

## Don't move `.well-known/assetlinks.json`

It lets the [Two Pots](https://github.com/AnoushahWasif/two-pots) Android app open its page full screen. Android only looks for it at the root of the site, so it can't live in that repo.

## License

Code: [MIT](LICENSE). Fonts: Schibsted Grotesk and Martian Mono, under the SIL Open Font License (texts in `fonts/`).
