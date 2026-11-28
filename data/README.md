# data

Everything the site says lives in this folder. Edit these files; the HTML
pages and `js/` only display them.

| File        | Shows up on                                   |
| ----------- | --------------------------------------------- |
| `site.json` | every page: the nav and the social links      |
| `home.json` | the home page                                 |
| `cv.json`   | the CV, the projects page, and entry pages    |

**Rules for every file**

- Paths like `assets/prof_pic.jpg` or `cv.html` are relative to the site root.
  Full URLs (`https://...`) work anywhere a link is expected.
- Text may contain HTML, e.g. a link: `<a href='https://...'>name</a>`. Use
  single quotes inside HTML so you don't have to escape them.
- JSON is strict: no comments, no comma after the last item, and every
  string in double quotes. If a file has a mistake, the page says which
  file and what's wrong at the top, instead of rendering.

**Previewing locally:** pages read these files over the web, so opening
`index.html` straight from disk shows only an error. From the site folder, run
`python -m http.server` and open <http://localhost:8000>.

## site.json

```json
{
  "nav":    [{ "label": "CV", "href": "cv.html", "alsoCurrentOn": ["entry.html"] }],
  "social": [{ "label": "GitHub", "href": "https://github.com/..." }]
}
```

- `nav`: the tabs, in order. The tab for the page you're on is underlined;
  `alsoCurrentOn` (optional) lists other pages that count as that tab.
- `social`: the small links above the nav, in order.

## home.json

The home page reads top to bottom as a build log: who you are in one line,
what you're doing now, what you've shipped, and a dated log. The long bio
folds under "[+] about me".

| Field          | What it is                                                          |
| -------------- | ------------------------------------------------------------------- |
| `photo`        | `{ "src": "assets/prof_pic.jpg", "alt": "mrunal" }`                 |
| `greeting`     | the first line, e.g. `"bello globo,"`                               |
| `name`         | the second line, "I am" then your name in the signature font        |
| `headline`     | one sentence, large: `"I build end-to-end AI systems."`             |
| `tagline`      | one line under it, e.g. `"ML/AI engineer · M.S. in AI · always learning"` |
| `status`       | the `$ status` box: `{ "updated": "Nov 2026", "lines": [{ "label": "writing", "text": "..." }] }`. Text may hold links |
| `shipped`      | `[{ "title": "...", "result": "85% accuracy", "href": "entry.html?section=experience&id=silver-touch" }]`: one row each, name left, result right |
| `log`          | `[{ "date": "2026-10", "text": "..." }]`, newest first, one line each |
| `bio`          | the long intro, folded under "[+] about me" (HTML allowed, e.g. the BANG! tooltip) |
| `announcement` | a short notice under the status box; `""` hides it                  |

A list left empty (`[]`) hides its heading. Keep each line to one line: the
details belong on the CV and the entries' own pages.

## cv.json

```json
{
  "pdf": "assets/cv.pdf",
  "defaultThumbnail": "assets/cv/default-thumbnail.svg",
  "sections": [ ... ]
}
```

- `pdf`: shows a `[pdf]` link on the CV; `""` hides it.
- `defaultThumbnail`: the picture for entries without their own `thumbnail`.
- `author`: your name, shown under each entry's `quote` as "— Name".
- `sections`: shown on the CV in this order. A section with no entries is
  hidden.

### A section

| Field          | What it is                                                        |
| -------------- | ----------------------------------------------------------------- |
| `id`           | short name used in links, e.g. `"research"`                       |
| `title`        | the heading, e.g. `"awards & fellowships"`                        |
| `thumbnails`   | optional: `true` shows entries as [photo \| text] on the CV       |
| `projectsPage` | optional: `true` also lists the section on the projects page      |
| `booksPage`    | optional: `true` lists the section on the books page, one cover per entry |
| `intro`        | optional: a line shown above the section on the books page        |
| `entries`      | the entries, in the order listed (put the newest first)           |

### An entry

| Field       | What it is                                                           |
| ----------- | -------------------------------------------------------------------- |
| `id`        | short name, unique within its section, used in its page's link       |
| `title`     | school, company, project, or award name                              |
| `role`      | optional: degree, position, or awarding body                         |
| `location`  | optional                                                             |
| `start`     | `"YYYY-MM"` or `"YYYY"`                                              |
| `end`       | same format; leave it out while ongoing ("present")                  |
| `date`      | instead of `start`/`end`, for one-off things like an award           |
| `group`     | optional: a sub-group, e.g. `"Safety AI"`. Collapsible on the CV, a filter on the projects page |
| `summary`   | optional: a line or two shown in lists                               |
| `thumbnail` | optional: a picture, e.g. `"assets/cv/my-project.png"`               |
| `cover`     | optional: short text shown large in place of a picture, e.g. `"SD"`, when there's no `thumbnail` |
| `highlights`| optional: results as small tags in lists, e.g. `["85% rule detection", "2,000+ labeled sentences"]` |
| `results`   | optional: headline numbers in a `$ result` box at the top of the entry's page, e.g. `[{ "value": "85%", "label": "rule-based detection" }]` |
| `links`     | optional: `{ "paper": "https://...", "code": "https://..." }`, shown as `[paper] [code]` in that order. Research usually has paper and code; projects live and code. A link left as `""` is a placeholder and stays hidden until it has a URL |
| `featured`  | optional, in `projectsPage` sections: `true` puts it at the top of the projects page as a large card |
| `quote`     | optional: 2–3 lines in your own words (the people, what it taught you), shown centered in quotes at the top of the entry's page, signed with `author`. `""` hides it |
| `details`   | optional: the entry's own page, as a list of blocks, or, for a long page, the name of its page file, e.g. `"pages/silver-touch.json"`. Having details or a quote is what adds `[learn more →]` |

### details

A list of blocks, shown in order on the entry's page. A short list can sit
right in cv.json; a long one (coursework, a project write-up) goes in its own
file in `data/pages/`, named after the entry's `id`, so cv.json stays a short
list:

```json
"details": "pages/silver-touch.json"
```

`data/pages/silver-touch.json` then holds just the list, `[ {...}, {...} ]`.

Each block can have any of these, shown in this order:

```json
"details": [
  { "heading": "the problem,", "text": "One paragraph." },
  { "heading": "the model,", "text": ["First paragraph.", "Second paragraph."] },
  { "heading": "coursework,", "items": ["Machine Learning", "NLP"] },
  { "image": "assets/cv/figure.png", "caption": "What the figure shows." }
]
```

- `heading`: a sub-heading
- `subheading`: a smaller heading, for steps inside a section (e.g. under "action,")
- `text`: a paragraph, or a list of paragraphs
- `items`: a bulleted list
- `image` and `caption`: a picture and the line under it

They show in that order, so a list split by semester is one block per
semester, with only the first carrying the heading:

```json
{ "heading": "coursework,", "text": "Fall 2026", "items": ["EECE5644: ...", "CS5130: ..."] },
{ "text": "Spring 2027", "items": ["..."] }
```

An architecture diagram, or any figure, is a block with an `image`, and it
works in every section (experience, research, projects). Keep each entry's
images in a folder named after its `id`:

```json
{ "heading": "architecture,", "image": "assets/cv/silver-touch/overview.svg", "caption": "How the parts connect." }
```

Any image format works (`.png`, `.jpg`, `.svg`). It shows at its own size,
shrunk to fit the column (700px wide at most). To put text after a figure,
start a new block without a heading.

A story told STAR-style (situation, task, action, result) is four headings,
with `subheading` blocks for the steps under action:

```json
{ "heading": "situation,", "text": "What was going on." },
{ "heading": "task,", "text": "What you had to do." },
{ "heading": "action,", "text": "How you did it, overall." },
{ "subheading": "first step", "text": "...", "image": "assets/cv/<entry-id>/step.svg" },
{ "heading": "result,", "items": ["a number", "what changed"] }
```

## Examples

An award:

```json
{ "id": "some-fellowship", "title": "Name of the fellowship", "role": "Awarding body", "date": "2026-04" }
```

A project:

```json
{
  "id": "multimodal-search",
  "group": "AI/ML",
  "title": "Multimodal search",
  "start": "2025-06",
  "end": "2025-08",
  "summary": "One line on what it does.",
  "thumbnail": "assets/cv/multimodal-search.png",
  "links": { "live": "https://...", "code": "https://github.com/..." },
  "featured": true,
  "details": [{ "heading": "overview,", "text": "..." }]
}
```

A community contribution:

```json
{ "id": "some-repo", "group": "Open Source", "title": "Project name", "role": "Contributor", "start": "2025-01", "links": { "github": "https://github.com/..." } }
```
