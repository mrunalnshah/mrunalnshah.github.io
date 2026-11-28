// The home page (index.html), from data/home.json, drawn into
// <div id="home">: who I am in one line, a "$ status" box, what I've
// shipped, a dated log, and the long bio folded under "[+] about me".
// Needs js/data.js.

(function () {
  function heroHTML(home) {
    return `
      <section class="home-hero">
        <img class="home-photo" src="${siteURL(home.photo.src)}" alt="${home.photo.alt}" />
        <div>
          <p class="home-greeting">${home.greeting}</p>
          <p class="home-name">I am <span class="signature">${home.name}</span></p>
          <h1 class="home-headline"><span class="cv-meta">$</span> ${home.headline}</h1>
          <p class="cv-meta">${home.tagline}</p>
        </div>
      </section>`;
  }

  // "$ status": a few labeled lines on what I'm doing now.
  function statusHTML(status) {
    if (!status || !status.lines || status.lines.length === 0) return "";
    const rows = status.lines.map(
      (line) => `<div class="box-row"><span class="box-label">${line.label}</span><span>${line.text}</span></div>`
    );
    return `
      <section class="box" aria-label="Status">
        <div class="box-bar"><span>$ status</span><span>${status.updated ? `updated ${status.updated}` : ""}</span></div>
        <div class="box-rows">${rows.join("")}</div>
      </section>`;
  }

  // "shipped,": one row per thing I built, each with one result.
  function shippedHTML(shipped) {
    if (!shipped || shipped.length === 0) return "";
    const rows = shipped.map(
      (item) => `
        <a class="shipped-row" href="${siteURL(item.href)}">
          <span class="cv-title">${item.title}</span>
          <span class="cv-meta">${item.result}</span>
        </a>`
    );
    return `<h2 class="rule-heading">shipped,</h2><div class="shipped">${rows.join("")}</div>`;
  }

  // "log,": dated one-liners, newest first.
  function logHTML(log) {
    if (!log || log.length === 0) return "";
    const rows = log.map(
      (item) => `<div class="log-row"><span class="log-date">${item.date}</span><span>${item.text}</span></div>`
    );
    return `<h2 class="rule-heading">log,</h2><div class="log">${rows.join("")}</div>`;
  }

  function render(home) {
    const announcement = home.announcement
      ? `<h2 class="rule-heading">announcement,</h2><p>${home.announcement}</p>`
      : "";
    const about = home.bio
      ? `<details class="home-more">
           <summary>about me</summary>
           <p class="bio">${home.bio}</p>
         </details>`
      : "";

    document.getElementById("home").innerHTML =
      heroHTML(home) +
      statusHTML(home.status) +
      announcement +
      shippedHTML(home.shipped) +
      logHTML(home.log) +
      about;
  }

  loadData("home").then(render);
})();
