# Everything else

How to add each kind of entry, and how to change the site's structure. For
projects and research, see [projects.md](projects.md). For every field, see
[data/README.md](../data/README.md).

## Books

Books live in the `books` section of `data/cv.json`. It's marked
`"booksPage": true`, so every entry there also gets a cover on the Books page.

```json
{
  "id": "system-design-from-first-principles",
  "title": "System Design from First Principles",
  "cover": "SD",
  "summary": "One line on what the book teaches.",
  "links": { "read": "https://...", "github": "https://github.com/..." }
}
```

- **Cover:** use `"thumbnail": "assets/cv/<id>.svg"` for artwork (like the
  chinchilla), or `"cover": "SD"` for a text cover.
- **Links:** the cover links to the first link, so put `read` first once the
  book has a site.
- **More books:** add another entry. The nav stays at four tabs.

## Experience

```json
{
  "id": "acme",
  "title": "Acme Corp",
  "role": "ML Engineer Intern",
  "location": "Boston, MA",
  "start": "2027-06",
  "end": "2027-08",
  "summary": "One line: the problem and what you built.",
  "highlights": ["40% faster inference", "shipped to 3 teams"],
  "results": [{ "value": "40%", "label": "faster inference" }],
  "quote": "Two or three lines of thanks: your manager by name, and what it taught you.",
  "details": "pages/acme.json"
}
```

Write the story page STAR-style, exactly as in
[projects.md, step 2](projects.md#2-the-story-page). For work done at a
company, show the method and leave out its data (see
[images](projects.md#3-images-and-diagrams)).

A role with little to say yet, like a new fellowship, needs only `summary`.
Add a `quote` and it gets its own page.

## Awards and fellowships

```json
{ "id": "some-fellowship", "title": "Name of the award", "role": "Who gave it", "date": "2026-04", "summary": "One line: what it's for." }
```

Use `date` (one-off) instead of `start`/`end`. For a certificate, put the file
in `assets/` and add `"links": { "certificate": "assets/cv/cert.pdf" }`.

## Education and coursework

The list entry stays short. Coursework goes in a page file, with one block per
semester, and only the first block carries the heading:

```json
[
  { "heading": "coursework,", "text": "Fall 2026", "items": [
      "EECE5644: Introduction to Machine Learning by Prof. <a href='https://...'>Name</a>"
  ] },
  { "text": "Spring 2027", "items": ["..."] }
]
```

To add a new semester, add one more `{ "text": ..., "items": [...] }` block at
the end. Link professors with `<a href='...'>`, using single quotes inside the
JSON string.

## Community

Open-source work, notes, datasets, talks, mentoring:

```json
{ "id": "kaggle-datasets", "title": "Kaggle datasets", "role": "Curator", "summary": "One line with the number: 500+ downloads.", "links": { "dataset": "https://..." } }
```

## Sections

- **Order:** the CV shows sections in the order they appear in `sections`.
  Move a whole `{ ... }` block to reorder.
- **Hide:** a section with `"entries": []` is hidden everywhere.
- **New section** (e.g. talks or publications): add
  `{ "id": "talks", "title": "talks", "entries": [] }`. It appears on the CV
  and in its "jump to" links.
- **Pictures:** `"thumbnails": true` lays entries out as [picture | text].
- **Other pages:** `"projectsPage": true` lists the section on Projects, and
  `"booksPage": true` lists it on Books.
- **Groups:** give entries a `group` to collapse them under it on the CV and
  filter by it on Projects.

## Nav and social links

`data/site.json`:

```json
"nav": [
  { "label": "Home", "href": "index.html" },
  { "label": "Books", "href": "books.html" },
  { "label": "Projects", "href": "projects.html" },
  { "label": "CV", "href": "cv.html", "alsoCurrentOn": ["entry.html"] }
],
"social": [{ "label": "GitHub", "href": "https://github.com/..." }]
```

Keep the nav at four or five tabs. Group new things into a page, as Books does
for books.

## A PDF CV

Put the PDF in `assets/` and set `"pdf": "assets/cv.pdf"` at the top of
`cv.json`. A `[pdf]` link then appears on the CV page.

## JSON gotchas

| Problem                     | Fix                                                       |
| --------------------------- | --------------------------------------------------------- |
| page says "Couldn't read…"  | a JSON mistake, almost always a missing or extra comma     |
| a link breaks the file      | use single quotes inside strings: `<a href='...'>`         |
| a quote mark inside text    | write `\"`, or use ’ and “ ” typographic quotes            |
| a placeholder link shows    | leave it as `""`; empty links are hidden                    |
| image path doesn't load     | use forward slashes: `assets/cv/x.png`, never `\`          |
| edit doesn't show up        | hard-reload with Ctrl+F5 to skip the browser's cache        |

## Links to an entry

Any entry's page is `entry.html?section=<section id>&id=<entry id>`. For
example, `entry.html?section=experience&id=silver-touch`. Use these links in
`home.json`, LinkedIn, or your resume.
