(function () {
  "use strict";
  var MANIFEST = "https://raw.githubusercontent.com/brianshef-ninjaone/awesome-boosted-claude/main/manifest.json";
  var TEAMS = [
    ["research", "Research"], ["design", "Design"], ["engineering", "Engineering"],
    ["general", "General productivity"], ["safety", "Safety"]
  ];
  var NOTES = {
    "last30days": "Research a topic across the last 30 days.",
    "rea": "Reverse-engineer apps, binaries, and web bundles.",
    "context7": "Current library documentation on demand.",
    "graphifyy": "Turn a codebase into a queryable knowledge graph.",
    "impeccable": "Design, critique, and polish front ends.",
    "diagram-design": "Branded diagrams as clean HTML and SVG.",
    "archify": "Architecture and pull-request diagrams.",
    "frontend-design": "Guidance for distinctive front-end design.",
    "brag": "Turn a project into a short showcase.",
    "understand-anything": "Explore and explain an unfamiliar codebase.",
    "ui-ux-pro-max": "Design intelligence for interfaces.",
    "mattpocock-skills": "Engineering skills for diagnosis, TDD, and review.",
    "owasp-security": "Review code for security vulnerabilities.",
    "superpowers": "Structured engineering workflows.",
    "voltagent-core-dev": "Core development agents.",
    "voltagent-dev-exp": "Developer experience agents.",
    "voltagent-infra": "Infrastructure agents.",
    "voltagent-qa-sec": "Quality and security agents.",
    "serena": "Semantic code navigation and editing.",
    "serena-agent": "The tool behind the Serena MCP server.",
    "humanizer": "Make writing sound like the writer.",
    "example-skills": "Anthropic's example skills.",
    "claude-md-management": "Keep CLAUDE.md files accurate.",
    "my-adhd-caveman": "Short, numbered replies, action first.",
    "cc-safety-net": "Guards against destructive commands."
  };
  var FALLBACK = {
    plugins: [
      ["last30days","research"],["rea","research"],["impeccable","design"],["diagram-design","design"],["archify","design"],
      ["frontend-design","design"],["brag","design"],["understand-anything","engineering"],["ui-ux-pro-max","engineering"],
      ["mattpocock-skills","engineering"],["owasp-security","engineering"],["superpowers","engineering",true],
      ["voltagent-core-dev","engineering",true],["voltagent-dev-exp","engineering",true],["voltagent-infra","engineering",true],
      ["voltagent-qa-sec","engineering",true],["humanizer","general"],["example-skills","general"],
      ["claude-md-management","general"],["my-adhd-caveman","general"],["cc-safety-net","safety"]
    ].map(function (p) { return { name: p[0], team: p[1], off: !!p[2] }; }),
    extra: [{ name: "context7", team: "research" }, { name: "graphifyy", team: "research" }, { name: "serena", team: "engineering" }]
  };

  function fromManifest(m) {
    var plugins = (m.plugins || []).map(function (p) {
      return { name: String(p.id).split("@")[0], team: p.team, off: p.enabledByDefault === false };
    });
    var mcp = Array.isArray(m.mcpServers) ? m.mcpServers : Object.keys(m.mcpServers || {}).map(function (k) { var v = m.mcpServers[k]; v.name = v.name || k; return v; });
    var extra = mcp.filter(function (s) { return s.team && s.team !== "aws"; }).map(function (s) { return { name: s.name, team: s.team }; });
    (m.tools || []).forEach(function (t) { if (t.team === "research") extra.push({ name: t.name, team: t.team }); });
    return { plugins: plugins, extra: extra };
  }

  var tabs = document.getElementById("tabs"), panel = document.getElementById("panel"), src = document.getElementById("src");
  var data = FALLBACK, current = "research";

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  function render() {
    tabs.textContent = "";
    TEAMS.forEach(function (t) {
      var items = data.plugins.concat(data.extra).filter(function (x) { return x.team === t[0]; });
      if (!items.length) return;
      var b = el("button", "", t[1] + " (" + items.length + ")");
      b.type = "button"; b.setAttribute("role", "tab"); b.id = "tab-" + t[0];
      b.setAttribute("aria-selected", String(t[0] === current)); b.setAttribute("aria-controls", "panel");
      b.tabIndex = t[0] === current ? 0 : -1;
      b.addEventListener("click", function () { current = t[0]; render(); });
      b.addEventListener("keydown", function (e) {
        var bs = Array.prototype.slice.call(tabs.children), i = bs.indexOf(b);
        if (e.key === "ArrowRight") { bs[(i + 1) % bs.length].click(); tabs.querySelector('[aria-selected="true"]').focus(); }
        if (e.key === "ArrowLeft") { bs[(i - 1 + bs.length) % bs.length].click(); tabs.querySelector('[aria-selected="true"]').focus(); }
      });
      tabs.appendChild(b);
    });
    panel.setAttribute("aria-labelledby", "tab-" + current);
    panel.textContent = "";
    data.plugins.concat(data.extra).filter(function (x) { return x.team === current; }).forEach(function (x) {
      var r = el("div", "row");
      r.appendChild(el("b", "", x.name));
      r.appendChild(el("span", "", NOTES[x.name] || ""));
      if (x.off) r.appendChild(el("em", "", "off by default"));
      panel.appendChild(r);
    });
  }

  render();
  src.textContent = "Showing a saved copy of the manifest.";
  fetch(MANIFEST).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (m) {
    data = fromManifest(m); render(); src.textContent = "Read live from manifest.json in the awesome-boosted-claude repo.";
  }).catch(function () {});

  var btn = document.getElementById("copy"), lbl = document.getElementById("copy-t");
  btn.addEventListener("click", function () {
    var text = document.getElementById("cmd").textContent;
    var done = function (ok) { lbl.textContent = ok ? "Copied" : "Press Ctrl+C"; setTimeout(function () { lbl.textContent = "Copy"; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });

  var links = document.querySelectorAll(".rail nav a[data-s]");
  function setOn(id) { links.forEach(function (a) { a.classList.toggle("on", a.dataset.s === id); }); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setOn(e.target.id); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    ["projects", "teams", "about"].forEach(function (id) { io.observe(document.getElementById(id)); });
    window.addEventListener("scroll", function () {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) setOn("about");
    }, { passive: true });
  }

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(document.querySelectorAll("video.clip"), function (promo) {
    if ("IntersectionObserver" in window && !calm) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) promo.play().catch(function () {}); else promo.pause(); });
      }, { threshold: 0.5 }).observe(promo);
    }
    promo.addEventListener("click", function () {
      if (promo.paused) { promo.muted = false; promo.currentTime = 0; promo.play().catch(function () {}); return; }
      promo.muted = !promo.muted;
    });
  });
})();
