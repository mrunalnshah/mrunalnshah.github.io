// Links to other websites (GitHub, LinkedIn, a paper, a dataset) open in a
// new tab, so the portfolio stays open behind them. Links within this site
// open in place, as usual.
//
// One listener on the whole page decides at click time, so it covers every
// link: the nav, links drawn from data/*.json, and links written inside the
// JSON text itself. Load this in <head> on every page:
//
//   <script src="js/links.js"></script>

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || !/^https?:$/.test(link.protocol) || link.origin === location.origin) return;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
