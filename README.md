# mrunalnshah.github.io

My personal website, built as a build log: what I'm doing now, what I've
shipped, my books, my projects, and an interactive CV. It's plain HTML, CSS,
and JavaScript, with no build step and no framework. All the words live in
JSON files.

## Run it locally

```bash
git clone https://github.com/mrunalnshah/mrunalnshah.github.io.git
cd mrunalnshah.github.io
python -m http.server
```

Open <http://localhost:8000>. A local server is needed because the pages read
their content from JSON, so opening `index.html` directly won't work.

## Pages

| Page            | What it shows                                                   |
| --------------- | --------------------------------------------------------------- |
| `index.html`    | hello, a `$ status` box, what I've shipped, a dated log          |
| `books.html`    | my books, one cover each                                         |
| `projects.html` | research and projects, filterable by group                       |
| `cv.html`       | every section, collapsible, with jump links                      |
| `entry.html`    | one entry's "learn more" page: results, quote, story, diagrams   |

## Edit the content

You only edit files in `data/`. The HTML and JS just draw what's there.

| File             | Controls                                              |
| ---------------- | ----------------------------------------------------- |
| `data/site.json` | nav tabs and social links                             |
| `data/home.json` | the home page                                         |
| `data/cv.json`   | the CV, projects, and books pages: every entry, short |
| `data/pages/`    | long "learn more" pages, one file per entry           |
| `assets/`        | photos, thumbnails, diagrams                          |

### Guides

- [Add a project or research](docs/projects.md): a list entry, its story
  page, diagrams, results, and a quote, step by step.
- [Keep the home page current](docs/home.md): status, shipped, and log.
- [Everything else](docs/everything-else.md): books, experience, awards,
  coursework, community, the nav, and images.
- [Field reference](data/README.md): every field in every JSON file.

## After editing

1. Reload the page locally. If the JSON has a mistake (usually a missing or
   extra comma), the page says which file it couldn't read.
2. Commit and push. GitHub Pages publishes within a minute or two.
3. If a deploy fails to start, open the failed run under **Actions** on
   GitHub and click **Re-run all jobs**.

## Make it your own

1. Fork this repo and rename it to `<your-username>.github.io`.
2. Replace the content in `data/` and the photos in `assets/`.
3. Push. GitHub Pages publishes it at `https://<your-username>.github.io`
   (turn it on under Settings → Pages if needed).

## Layout

```
index.html, books.html, projects.html, cv.html, entry.html   page shells
data/     content (JSON), field reference in data/README.md
docs/     how-to guides
js/       draws the pages from data/
assets/   images and fonts
style.css
```

## License

[MIT](LICENSE)
