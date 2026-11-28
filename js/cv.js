// Draws pages from data/cv.json. Needs js/data.js. Four kinds of page use
// this script, and each is recognized by the element it provides:
//
//   cv.html, with <div id="cv">: the whole CV, every non-empty section.
//   projects.html, with <div id="cv-projects">: featured entries, then the
//     sections marked `projectsPage` as filterable lists. Each part's
//     id is its section id (or "featured"), so projects.html#research
//     leads straight to it.
//   books.html, with <div id="cv-books">: the sections marked `booksPage`,
//     one cover per book.
//   entry.html?section=<id>&id=<id>, with <div id="cv-entry">: one entry's
//     own page, from its `details`: written in cv.json, or, for a long page,
//     in its own file such as data/pages/silver-touch.json. Lists link here
//     for every entry that has details.
//
// Everything meant to be customized is in data/cv.json; this file only
// draws it.

(function () {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // data/cv.json, set once it has loaded.
  let CV;

  // "2026-09" -> "Sep 2026", "2024" -> "2024".
  function formatDate(date) {
    const [year, month] = date.split("-");
    return month ? `${MONTHS[month - 1]} ${year}` : year;
  }

  // "Sep 2026 – present", or a single date for one-off entries like awards.
  function formatDates(entry) {
    if (entry.date) return formatDate(entry.date);
    if (!entry.start) return "";
    const end = entry.end ? formatDate(entry.end) : "present";
    return `${formatDate(entry.start)} – ${end}`;
  }

  // Title and dates on one line, role and location on the next: the part
  // of an entry shown both on cv.html and on the entry's own page.
  function factsHTML(entry, titleTag) {
    let html = `
      <div class="cv-row">
        <${titleTag} class="cv-title">${entry.title}</${titleTag}>
        <span class="cv-meta">${formatDates(entry)}</span>
      </div>`;

    if (entry.role || entry.location) {
      html += `
      <div class="cv-row">
        <span>${entry.role || ""}</span>
        <span class="cv-meta">${entry.location || ""}</span>
      </div>`;
    }
    return html;
  }

  // "[learn more →] [paper] [code]". A link left as "" is a placeholder and
  // isn't shown until it has a URL.
  function linksHTML(links, moreHref) {
    const items = [];
    if (moreHref) items.push(`[<a href="${moreHref}">learn more →</a>]`);
    for (const [label, href] of Object.entries(links || {})) {
      if (href) items.push(`[<a href="${siteURL(href)}">${label}</a>]`);
    }
    return items.length ? `<p class="cv-meta">${items.join(" ")}</p>` : "";
  }

  // The URL of an entry's own page, or null if it has neither details (a
  // list, or a page file's name) nor a quote to show there.
  function pageURL(section, entry) {
    if (!entry.quote && !(entry.details && entry.details.length > 0)) return null;
    return siteURL(`entry.html?section=${section.id}&id=${entry.id}`);
  }

  // The entry's picture, linking to its page if it has one: its thumbnail;
  // else its `cover` text ("SD") on a plain card; else the default
  // thumbnail, marked cv-placeholder so it is fitted, not cropped.
  function imageHTML(section, entry, className) {
    let face;
    if (!entry.thumbnail && entry.cover) {
      face = `<span class="${className} cv-cover" aria-hidden="true">${entry.cover}</span>`;
    } else {
      const src = siteURL(entry.thumbnail || CV.defaultThumbnail);
      const classes = entry.thumbnail ? className : `${className} cv-placeholder`;
      face = `<img class="${classes}" src="${src}" alt="" loading="lazy" />`;
    }
    const page = pageURL(section, entry);
    return page ? `<a href="${page}" tabindex="-1">${face}</a>` : face;
  }

  function summaryHTML(entry) {
    return entry.summary ? `<p>${entry.summary}</p>` : "";
  }

  // "85% rule detection · 75% auto-detection": an entry's results at a
  // glance, as small tags under its summary.
  function highlightsHTML(entry) {
    if (!entry.highlights || entry.highlights.length === 0) return "";
    return `<p class="cv-tags">${entry.highlights.map((h) => `<span>${h}</span>`).join("")}</p>`;
  }

  // "jump to: [education] [awards] ...": links to each part of a page.
  function jumpHTML(parts) {
    const links = parts.map(([id, title]) => `[<a href="#${id}">${title}</a>]`);
    return `<p class="cv-meta">jump to: ${links.join(" ")}</p>`;
  }

  // A "jump to" link opens its part, in case it was hidden.
  function openJumpTarget(event) {
    const jump = event.target.closest('a[href^="#"]');
    const part = jump && document.getElementById(jump.hash.slice(1));
    if (part) part.open = true;
  }

  // A part of a page that hides and shows from its heading, e.g. "[-] education,"
  // on cv.html or "[-] research," on projects.html. Starts open.
  function partHTML(id, title, contents) {
    return `
      <details class="cv-part" id="${id}" open>
        <summary><h3>${title},</h3></summary>
        ${contents}
      </details>`;
  }

  // The parts didn't exist when the browser looked for #research in the URL
  // (e.g. from an entry page's back link), so go there now.
  function showPartInURL() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      target.open = true;
      target.scrollIntoView();
    }
  }

  // Sections that have something to show, optionally only those matching.
  function sectionsWithEntries(keep = () => true) {
    return CV.sections.filter((s) => keep(s) && s.entries && s.entries.length > 0);
  }

  // [[group, entries], ...]: groups in order of first appearance, entries in
  // their listed order, and ungrouped entries first under the group "".
  function groupEntries(entries) {
    const groups = new Map([["", []]]);
    for (const entry of entries) {
      const group = entry.group || "";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(entry);
    }
    return [...groups].filter(([, list]) => list.length > 0);
  }

  // ---- cv.html -----------------------------------------------------------

  // One entry on cv.html. In thumbnail sections it is laid out as
  // [thumbnail | text].
  function entryHTML(section, entry) {
    const text = `
      ${factsHTML(entry, "span")}
      ${summaryHTML(entry)}
      ${highlightsHTML(entry)}
      ${linksHTML(entry.links, pageURL(section, entry))}`;

    if (!section.thumbnails) {
      return `<div class="cv-entry">${text}</div>`;
    }

    return `
      <div class="cv-entry cv-card">
        ${imageHTML(section, entry, "cv-thumb")}
        <div>${text}</div>
      </div>`;
  }

  function renderCV(container) {
    const sections = sectionsWithEntries();
    let html = jumpHTML(sections.map((s) => [s.id, s.title]));

    if (CV.pdf) {
      html += `<p class="cv-meta">[<a href="${siteURL(CV.pdf)}">pdf</a>]</p>`;
    }

    // Each section hides and shows from its heading. Inside it, ungrouped
    // entries are always shown; each group starts collapsed so the page stays
    // short, and readers open only what interests them.
    for (const section of sections) {
      const contents = groupEntries(section.entries).map(([group, entries]) => {
        const list = entries.map((entry) => entryHTML(section, entry)).join("");
        return group
          ? `<details class="cv-group">
               <summary>${group} <span class="cv-count">(${entries.length})</span></summary>
               ${list}
             </details>`
          : list;
      }).join("");
      html += partHTML(section.id, section.title, contents);
    }

    container.innerHTML = html;
    container.addEventListener("click", openJumpTarget);
    showPartInURL();
  }

  // ---- projects.html -----------------------------------------------------

  // Featured entries first, as large cards, then each `projectsPage`
  // section as a list of [thumbnail | text] rows that can be filtered by
  // group. "jump to" links at the top lead to each part, and each part hides
  // or shows from its heading.
  function renderProjects(container) {
    const sections = sectionsWithEntries((s) => s.projectsPage);
    const featured = sections.flatMap((s) =>
      s.entries.filter((e) => e.featured).map((e) => featureHTML(s, e))
    );

    // [anchor id, heading, contents]
    const parts = [];
    if (featured.length > 0) {
      parts.push(["featured", "featured", featured.join("")]);
    }
    for (const section of sections) {
      const rows = section.entries.map((entry) => rowHTML(section, entry)).join("");
      parts.push([section.id, section.title, filtersHTML(section.entries) + rows]);
    }

    if (parts.length === 0) {
      container.innerHTML = `<p class="cv-meta">Coming soon.</p>`;
      return;
    }

    container.innerHTML =
      jumpHTML(parts) + parts.map(([id, title, contents]) => partHTML(id, title, contents)).join("");

    container.addEventListener("click", onProjectsClick);
    showPartInURL();
  }

  // A large card: full-width photo, then title, section and dates, summary,
  // and links.
  function featureHTML(section, entry) {
    const meta = [section.title, formatDates(entry)].filter(Boolean).join(" · ");
    return `
      <div class="cv-feature">
        ${imageHTML(section, entry, "cv-feature-img")}
        <div class="cv-row">
          <span class="cv-title">${entry.title}</span>
          <span class="cv-meta">${meta}</span>
        </div>
        ${summaryHTML(entry)}
        ${linksHTML(entry.links, pageURL(section, entry))}
      </div>`;
  }

  // One row: thumbnail left; title and group, summary, highlights, and links
  // right. `data-group` is what the filters match against.
  function rowHTML(section, entry) {
    return `
      <div class="cv-entry cv-card cv-row-item" data-group="${entry.group || ""}">
        ${imageHTML(section, entry, "cv-thumb")}
        <div>
          <div class="cv-row">
            <span class="cv-title">${entry.title}</span>
            <span class="cv-meta">${entry.group || formatDates(entry)}</span>
          </div>
          ${summaryHTML(entry)}
          ${highlightsHTML(entry)}
          ${linksHTML(entry.links, pageURL(section, entry))}
        </div>
      </div>`;
  }

  // "all  Safety AI  Medical Imaging": buttons that narrow a gallery to one
  // group. A section without groups gets none.
  function filtersHTML(entries) {
    const groups = groupEntries(entries).map(([group]) => group).filter(Boolean);
    if (groups.length === 0) return "";

    const buttons = [["", "all"], ...groups.map((g) => [g, g])].map(
      ([value, label]) =>
        `<button type="button" data-filter="${value}" aria-pressed="${value === ""}">${label}</button>`
    );
    return `<p class="cv-filters">${buttons.join("")}</p>`;
  }

  function onProjectsClick(event) {
    const button = event.target.closest("[data-filter]");
    if (button) {
      const part = button.closest(".cv-part");
      const group = button.dataset.filter;
      for (const b of part.querySelectorAll("[data-filter]")) {
        b.setAttribute("aria-pressed", b === button);
      }
      for (const row of part.querySelectorAll("[data-group]")) {
        row.hidden = group !== "" && row.dataset.group !== group;
      }
      return;
    }
    openJumpTarget(event);
  }

  // ---- books.html --------------------------------------------------------

  // Every entry of the sections marked `booksPage`, as a cover, a title, a
  // line, and links, under the section's `intro`. The cover links to the
  // book's first link.
  function renderBooks(container) {
    const sections = sectionsWithEntries((s) => s.booksPage);
    if (sections.length === 0) {
      container.innerHTML = `<p class="cv-meta">Coming soon.</p>`;
      return;
    }
    container.innerHTML = sections.map((section) => `
      ${section.intro ? `<p class="cv-meta">${section.intro}</p>` : ""}
      <div class="books">${section.entries.map(bookHTML).join("")}</div>`).join("");
  }

  function bookHTML(book) {
    const href = Object.values(book.links || {}).find(Boolean);
    const face = book.thumbnail
      ? `<img src="${siteURL(book.thumbnail)}" alt="" loading="lazy" />`
      : `<span class="book-mark">${book.cover || ""}</span>`;
    const cover = href
      ? `<a class="book-cover" href="${siteURL(href)}" aria-label="${book.title}">${face}</a>`
      : `<div class="book-cover">${face}</div>`;
    return `
      <article class="book">
        ${cover}
        <h3 class="cv-title">${book.title}</h3>
        ${summaryHTML(book)}
        ${linksHTML(book.links)}
      </article>`;
  }

  // ---- entry.html --------------------------------------------------------

  function renderEntry(container) {
    const params = new URLSearchParams(location.search);
    const sectionId = params.get("section");
    const id = params.get("id");
    const section = CV.sections.find((s) => s.id === sectionId);
    const entry = section && (section.entries || []).find((e) => e.id === id);

    if (!entry) {
      container.innerHTML =
        `<p>No entry "${id}" in section "${sectionId}" of data/cv.json.</p>` +
        backLinksHTML(section || {});
      return;
    }

    document.title = `${entry.title} | ${document.title}`;
    container.innerHTML = `
      ${backLinksHTML(section)}
      ${entry.thumbnail ? `<img class="cv-photo" src="${siteURL(entry.thumbnail)}" alt="" />` : ""}
      ${factsHTML(entry, "h2")}
      ${linksHTML(entry.links)}
      ${resultsHTML(entry)}
      ${quoteHTML(entry)}
      <article class="cv-body"></article>`;
    container.addEventListener("click", onFigureClick);

    const body = container.querySelector(".cv-body");
    detailsOf(entry).then((details) => { body.innerHTML = detailsHTML(details); });
  }

  // A promise of the entry's details: the list itself, or the list in the
  // page file it names (a path under data/, e.g. "pages/silver-touch.json").
  function detailsOf(entry) {
    return typeof entry.details === "string"
      ? loadData(entry.details)
      : Promise.resolve(entry.details || []);
  }

  // "[← cv] [← projects]": back to every page that lists this entry.
  function backLinksHTML(section) {
    const hash = section.id ? `#${section.id}` : "";
    const items = [`[<a href="${siteURL(`cv.html${hash}`)}">← cv</a>]`];
    if (section.projectsPage) {
      items.push(`[<a href="${siteURL(`projects.html#${section.id}`)}">← projects</a>]`);
    }
    return `<p class="cv-meta cv-back">${items.join(" ")}</p>`;
  }

  // "$ result": an entry's headline numbers, first thing on its page.
  function resultsHTML(entry) {
    if (!entry.results || entry.results.length === 0) return "";
    const cells = entry.results.map(
      (r) => `<div class="box-number"><strong>${r.value}</strong><span>${r.label}</span></div>`
    );
    return `
      <section class="box cv-results" aria-label="Results">
        <div class="box-bar"><span>$ result</span></div>
        <div class="box-numbers">${cells.join("")}</div>
      </section>`;
  }

  // A few lines in the author's own words, centered above an entry's
  // details: “...” — Mrunal Nirajkumar Shah. Hidden while `quote` is empty.
  function quoteHTML(entry) {
    if (!entry.quote) return "";
    const by = CV.author ? `<p class="cv-quote-by">— ${CV.author}</p>` : "";
    return `<blockquote class="cv-quote"><p>“${entry.quote}”</p>${by}</blockquote>`;
  }

  // An entry's details: each block may have a heading, a subheading (a
  // smaller heading under it), text (a paragraph or a list of them), items
  // (a bulleted list), and an image with a caption, shown in that order. The image links to itself; onFigureClick opens it in
  // the viewer, and without JS the link still shows it full size.
  function detailsHTML(details) {
    return details.map((block) => {
      const paragraphs = [].concat(block.text || []);
      return [
        block.heading ? `<h3>${block.heading}</h3>` : "",
        block.subheading ? `<h4>${block.subheading}</h4>` : "",
        ...paragraphs.map((p) => `<p>${p}</p>`),
        block.items ? `<ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>` : "",
        block.image
          ? `<a href="${siteURL(block.image)}"><img src="${siteURL(block.image)}" alt="${block.caption || ""}" /></a>`
          : "",
        block.caption ? `<p class="cv-meta">${block.caption}</p>` : "",
      ].join("");
    }).join("");
  }

  // ------------------------------------------------------------------------
  // The figure viewer: a figure on an entry's page opens large over the page.
  // Clicking the picture zooms in and out; clicking outside it, Esc, or
  // [close] goes back. Ctrl-, Shift-, and middle-clicks still open a new tab.

  let viewer; // the <dialog>, made on first use

  function onFigureClick(event) {
    const link = event.target.closest(".cv-body a");
    const img = link && link.querySelector("img");
    if (!img || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    openViewer(link.href, img.alt);
  }

  function openViewer(src, alt) {
    viewer = viewer || createViewer();
    const img = viewer.querySelector("img");
    img.classList.remove("zoomed");
    img.classList.toggle("cv-fill", /\.svg$/i.test(src)); // drawings scale up sharply; photos would blur
    img.style.width = "";
    img.src = src;
    img.alt = alt;
    viewer.showModal();
  }

  function createViewer() {
    const dialog = document.createElement("dialog");
    dialog.className = "cv-viewer";
    dialog.innerHTML = `
      <div class="cv-viewer-bar cv-meta cv-small">
        <span>click to zoom</span>
        <button type="button">[close]</button>
      </div>
      <div class="cv-viewer-frame"><img alt="" /></div>`;
    document.body.append(dialog);

    const frame = dialog.querySelector(".cv-viewer-frame");
    dialog.querySelector("img").addEventListener("click", (event) => toggleZoom(event, frame));
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    // A click on the backdrop lands on the dialog itself, outside its box.
    dialog.addEventListener("click", (event) => {
      const box = dialog.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right &&
                     event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) dialog.close();
    });
    return dialog;
  }

  // Doubles the picture's size, keeping the clicked spot in the middle of the
  // frame; a second click fits it back.
  function toggleZoom(event, frame) {
    const img = event.currentTarget;
    const fitWidth = img.clientWidth;
    const x = event.offsetX / img.clientWidth;
    const y = event.offsetY / img.clientHeight;
    const zoomed = img.classList.toggle("zoomed");
    img.style.width = zoomed ? `${fitWidth * 2}px` : "";
    if (zoomed) {
      frame.scrollLeft = x * img.clientWidth - frame.clientWidth / 2;
      frame.scrollTop = y * img.clientHeight - frame.clientHeight / 2;
    }
  }

  // ------------------------------------------------------------------------

  const pages = [
    ["cv", renderCV],
    ["cv-projects", renderProjects],
    ["cv-books", renderBooks],
    ["cv-entry", renderEntry],
  ];

  loadData("cv").then((cv) => {
    CV = cv;
    for (const [id, render] of pages) {
      const container = document.getElementById(id);
      if (container) render(container);
    }
  });
})();
