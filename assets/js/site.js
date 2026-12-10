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

  document.addEventListener("DOMContentLoaded", function () {
    var i, nodes;
    nodes = document.querySelectorAll("[data-listen]");
    for (i = 0; i < nodes.length; i++) wireListen(nodes[i]);
    nodes = document.querySelectorAll("[data-config]");
    for (i = 0; i < nodes.length; i++) wireConfig(nodes[i]);
  });
})();
