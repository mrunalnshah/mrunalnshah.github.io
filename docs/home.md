# Keep the home page current

The home page is a build log. It's the one page people see first, so it
should always say what you're doing **now**. Everything is in
`data/home.json`.

```
bello globo,                       greeting
I am mrunalnshah                   name (signature font)
─────────────────
$ I build end-to-end AI systems.   headline
ML/AI engineer · ...               tagline

┌ $ status ─────── updated Nov 2026 ┐
│ writing    two open books, ...    │   status
│ studying   ...                    │
└───────────────────────────────────┘
shipped,                            shipped: one row each, name and result
log,                                log: dated one-liners
[+] about me                        bio, folded
```

## The status box

```json
"status": {
  "updated": "Nov 2026",
  "lines": [
    { "label": "writing", "text": "two open books, <a href='books.html'>from first principles</a>" },
    { "label": "studying", "text": "M.S. in AI, Northeastern" },
    { "label": "helping", "text": "Student Fellow, AI Makerspace" },
    { "label": "last shipped", "text": "compliance AI <a href='entry.html?section=experience&id=silver-touch'>[read the build →]</a>" }
  ]
}
```

- Keep it to three to five lines, each one short line.
- Good labels: `building`, `writing`, `studying`, `researching`, `helping`,
  `reading`, `last shipped`, `next`.
- Change `updated` whenever you edit it. A stale date reads as an abandoned
  site.
- Links go inside `text` as HTML, with **single quotes** (`href='...'`) so the
  JSON stays valid.

## Shipped

```json
{ "title": "Compliance AI · Silver Touch", "result": "85% rule-detection accuracy", "href": "entry.html?section=experience&id=silver-touch" }
```

- One row per thing you built, best first. Five or six rows at most; the
  projects page has the rest.
- `result` is one fact: a number, a user count, stars, downloads.
- `href` points to its page: `entry.html?section=<section id>&id=<entry id>`,
  `books.html`, or `cv.html#community`.

## Log

```json
{ "date": "2026-12", "text": "shipped the RAG evaluation harness" }
```

- Newest first, one line each, in lowercase like the rest of the site.
- Log real milestones: started, shipped, won, published, presented.
- Keep the last five or six; older ones can go, since the CV keeps the record.

## Headline, tagline, bio

- `headline`: one sentence about what you do. Change it rarely.
- `tagline`: role · where · one trait.
- `bio`: the long, personal version, folded under "[+] about me" so it never
  crowds the page. HTML is allowed (the BANG! tooltip lives here).
- `announcement`: a short notice under the status box, such as "Looking for
  summer 2027 internships". Set it to `""` to hide it.

## A monthly five-minute update

1. `status`: still true? Update the lines and `updated`.
2. Shipped anything? Add a `shipped` row and a `log` line.
3. Drop log lines older than about six months.
4. Reload locally, then commit and push.
