# Add a project or research

A project on this site has up to four parts. Only the first is required:

| Part              | Where it lives                        | Shows up on                          |
| ----------------- | ------------------------------------- | ------------------------------------ |
| 1. the list entry | `data/cv.json`, in `research` or `projects` | the projects page and the CV   |
| 2. the story page | `data/pages/<id>.json`                | its "learn more" page                |
| 3. images         | `assets/cv/<id>/`                     | the list (thumbnail) and the story   |
| 4. a home mention | `data/home.json`                      | "shipped," and "log," on the home page |

Pick a short `id` first, in lowercase with dashes, such as `rag-eval` or
`pneumonia-detection`. It names the page file, the image folder, and the link.

---

## 1. The list entry

Add it at the top of `entries` in the `research` or `projects` section of
`data/cv.json` (newest first). Both sections have `projectsPage: true`, so it
appears on the projects page as well as the CV.

```json
{
  "id": "rag-eval",
  "title": "RAG evaluation harness",
  "group": "AI/ML",
  "start": "2026-10",
  "summary": "Scores retrieval and answers for any RAG pipeline, so changes are measured, not guessed.",
  "highlights": ["12 metrics", "3x faster eval runs"],
  "thumbnail": "assets/cv/rag-eval/thumb.png",
  "links": { "live": "", "code": "https://github.com/..." },
  "details": "pages/rag-eval.json"
}
```

| Field        | How to write it                                                        |
| ------------ | ---------------------------------------------------------------------- |
| `title`      | the name people would search for                                        |
| `group`      | e.g. `"AI/ML"`, `"Safety AI"`, `"Full Stack"`. It becomes a filter on the projects page and a collapsible group on the CV. Reuse existing names |
| `start`/`end`| `"YYYY-MM"`; leave `end` out while it's ongoing                          |
| `summary`    | **one line**: what it does and why it matters. The story goes on the page |
| `highlights` | up to 3 results as small tags. Numbers beat adjectives                   |
| `thumbnail`  | optional. No picture? Use `"cover": "RE"` for a text cover, or leave both out for the default |
| `links`      | research: `paper`, `code`; projects: `live`, `code`. Leave one as `""` until it exists; it stays hidden |
| `featured`   | `true` puts it at the top of the projects page as a large card. Use it for one or two at most |
| `details`    | the story page's file name (step 2). Leave it out for a small project; it still lists, without "learn more" |

## 2. The story page

Create `data/pages/<id>.json`. It is just a list of blocks. Tell it STAR-style
(situation, task, action, result), which reads as a story, not a spec sheet:

```json
[
  {
    "heading": "situation,",
    "text": "One or two sentences: the problem, and why it hurt."
  },
  {
    "heading": "task,",
    "text": "What you set out to build, and what you owned."
  },
  {
    "heading": "action,",
    "text": "One sentence on the overall approach.",
    "image": "assets/cv/rag-eval/overview.svg",
    "caption": "A simplified view of the system. Shaded boxes are models."
  },
  {
    "subheading": "first step",
    "text": "What you did and the choice you made (and what you compared it with).",
    "image": "assets/cv/rag-eval/step-1.svg"
  },
  {
    "subheading": "second step",
    "text": "..."
  },
  {
    "heading": "result,",
    "items": [
      "the headline number, and what it was measured on",
      "what changed for the people who used it"
    ]
  },
  {
    "heading": "stack,",
    "items": ["language: Python", "models: ...", "serving: ..."]
  }
]
```

Each block can have, in this order: `heading`, `subheading`, `text` (one
paragraph, or a list of them), `items` (bullets), `image`, and `caption`.
`subheading` is a smaller heading for the steps under "action,".

A short project can skip the page file and put the list straight into
`"details": [ ... ]` in `cv.json`.

## 3. Images and diagrams

Put everything for one project in `assets/cv/<id>/`:

| Image          | Size and format                                                   |
| -------------- | ----------------------------------------------------------------- |
| `thumb.png`    | about 4:3, e.g. 600×450. Shown whole, never cropped                |
| diagrams       | SVG is best: sharp at any zoom, and tiny. PNG works too             |
| screenshots    | PNG or JPG, under ~500 KB                                          |

- **Diagrams in draw.io:** export with **File → Export as → SVG**, keeping
  **"Include a copy of my diagram"** checked, and save it as `name.drawio.svg`.
  The same file then opens again in draw.io for edits.
- **Style:** match the site with a cream background (`#f2efe7`), thin black
  lines, shaded boxes (`#e6e1d6`) for models, and dashed boxes for inputs. Keep
  it about 700px wide, read left to right.
- **Viewing:** every image on a story page opens in a viewer when clicked.
  Readers can zoom in and click outside to close, so detail stays readable on
  phones.
- **Work projects:** show the method, not the company's data. Leave out client
  documents, real rules, thresholds, and code, and say so in the caption ("A
  simplified view… internal documents and settings are left out").

## 4. Results and a quote

Two optional fields on the list entry make the story page open strong:

```json
"results": [
  { "value": "85%", "label": "rule-based detection" },
  { "value": "2,000+", "label": "sentences hand-labeled" }
],
"quote": "Two or three lines in your own words: who helped, and what it taught you."
```

- `results` draws a `$ result` box with the numbers at the top of the page.
  Use two to four.
- `quote` shows centered in quotes, signed "— your name" (the `author` at the
  top of `cv.json`). Keep it short; people skim.

## 5. Put it on the home page

When you ship it, add one line at the top of `shipped` and of `log` in
`data/home.json`:

```json
{ "title": "RAG evaluation harness", "result": "3x faster eval runs", "href": "entry.html?section=projects&id=rag-eval" }
```

```json
{ "date": "2026-12", "text": "shipped the RAG evaluation harness" }
```

Also update `status`, "last shipped". See [the home page guide](home.md).

---

## Writing it well

- **One line in lists, the story on the page.** The CV and projects page should
  scan in seconds.
- **Lead with the problem.** "Compliance review means reading every clause by
  hand. I built…" beats "Built a system that…".
- **Numbers, with their test set.** "85% accuracy" invites the question "on
  what?". Say it once on the page: "on a held-out 20% (400 sentences)".
- **Name what you compared.** "sBERT over SimCSE" shows judgment, not just tools.
- **Say what you owned.** "I owned the pipeline end to end" or "I built the
  retrieval stage".
- **Stay honest.** Leave out anything unfinished, or mark it as in progress.

## Before you push

- [ ] The JSON parses: reload locally, and an error names the file.
- [ ] The summary is one line and the highlights are three or fewer.
- [ ] Every link works, and placeholders are `""`, not "TODO".
- [ ] The images load, and the diagrams open and zoom in the viewer.
- [ ] Work projects contain no confidential data.
- [ ] Home: shipped, log, and status are updated if it's new.
