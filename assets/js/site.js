/* The Week in the Word — link wiring.
   Reads window.WITW_CONFIG (assets/js/config.js) and upgrades
   every [data-listen] / [data-config] element on the page.
   With no JavaScript, Listen buttons simply show their
   "Available at launch" fallback text. */
(function () {
  "use strict";
  var cfg = window.WITW_CONFIG || { listen: {}, social: {} };

  function wireListen(el) {
    var key = el.getAttribute("data-listen");
    var url = (cfg.listen && cfg.listen[key]) || "";
    if (url) {
      el.setAttribute("href", url);
      el.classList.remove("is-pending");
      el.removeAttribute("aria-disabled");
      var badge = el.querySelector(".lb-badge");
      if (badge) badge.remove();
    } else {
      el.removeAttribute("href");
      el.classList.add("is-pending");
      el.setAttribute("aria-disabled", "true");
    }
  }

  function wireConfig(el) {
    var key = el.getAttribute("data-config");
    var url = "";
    if (key === "substack") url = cfg.substack || "";
    else if (key === "rss") url = cfg.rss || "";
    else if (cfg.social && cfg.social[key]) url = cfg.social[key];
    if (url) el.setAttribute("href", url);
  }

  function wireTrailer() {
    var audio = document.getElementById("trailer-audio");
    if (audio && cfg.trailerAudio) audio.src = cfg.trailerAudio;
  }

  function wireCopyRss() {
    var btn = document.getElementById("copy-rss");
    if (!btn) return;
    var status = document.getElementById("copy-rss-status");
    function done() {
      if (status) status.textContent = "Copied — paste it into your podcast app.";
      btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = "Copy RSS Feed URL"; }, 2600);
    }
    btn.addEventListener("click", function () {
      var url = cfg.rss || btn.getAttribute("data-url") || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallback(); });
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute"; ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {
          if (status) status.textContent = "Copy this URL: " + url;
        }
        document.body.removeChild(ta);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var i, nodes;
    nodes = document.querySelectorAll("[data-listen]");
    for (i = 0; i < nodes.length; i++) wireListen(nodes[i]);
    nodes = document.querySelectorAll("[data-config]");
    for (i = 0; i < nodes.length; i++) wireConfig(nodes[i]);
    wireTrailer();
    wireCopyRss();
  });
})();
