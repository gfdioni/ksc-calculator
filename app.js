(function () {
  "use strict";
  var D = window.KSC_DATA;

  var state = { platform: "win", devices: 2500, arch: "dist", web: true, repo: false };

  /* device values the slider walks: a few small values, then 100s, then 1000s */
  var VALUES = (function () {
    var v = [1, 10, 25, 50, 75], i;
    for (i = 100; i < 2000; i += 100) v.push(i);
    for (i = 2000; i <= 100000; i += 1000) v.push(i);
    return v;
  })();

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  var num = function (n) { return n.toLocaleString("en-US"); };
  var fmtGB = function (g) { return g >= 1024 ? (g / 1024) + " TB" : g + " GB"; };
  var os = function () { return D[state.platform]; };

  function nearestIndex(n) {
    var lo = 0, hi = VALUES.length - 1;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (VALUES[mid] < n) lo = mid + 1; else hi = mid;
    }
    if (lo > 0 && Math.abs(VALUES[lo - 1] - n) < Math.abs(VALUES[lo] - n)) lo--;
    return lo;
  }

  function tierFor(dev) {
    var t = os().tiers;
    for (var i = 0; i < t.length; i++) if (dev <= t[i].max) return t[i];
    return t[t.length - 1];
  }

  function dbmsEngine() {
    var db = os().dbms;
    if (state.platform === "linux") return { name: db.engine, note: state.devices > 20000 ? db.over20k : "" };
    return { name: state.devices < db.threshold ? db.low : db.high, note: "" };
  }

  function syncMinutes() {
    var d = state.devices;
    if (d <= 10000) return 15;
    if (d <= 20000) return 30;
    if (d <= 30000) return 45;
    if (d <= 40000) return 60;
    if (d <= 50000) return 75;
    return 150;
  }

  function cpuText(r, o) {
    var s = r.c + (r.cr ? " (" + r.cr + " rec.)" : "") + " cores";
    var ghz = r.ghz || o.defaultGhz;
    if (ghz) s += " @ " + ghz + " GHz";
    if (r.ghzRec) s += " (" + r.ghzRec + " GHz rec.)";
    return s;
  }

  /* ---- rendering helpers ---- */
  function estTag(official) {
    if (official) return null;
    return el("span", "est", "est.");
  }
  function row(label, value, official, unit, wide) {
    var r = el("div", "row");
    r.appendChild(el("dt", null, label));
    var dd = el("dd", wide ? "wide" : null, value);
    if (unit) { var u = el("span", "unit", unit); dd.appendChild(u); }
    if (official === false) dd.appendChild(estTag(false));
    r.appendChild(dd);
    return r;
  }
  function card(title, tagText) {
    var c = el("article", "card");
    var h = el("h3");
    h.appendChild(el("span", null, title));
    if (tagText) h.appendChild(el("span", "tag", tagText));
    c.appendChild(h);
    return c;
  }
  function foot(c, text, strong) {
    var p = el("p", "foot");
    if (strong) p.appendChild(el("b", null, strong));
    p.appendChild(document.createTextNode(text));
    c.appendChild(p);
  }

  /* ---- results ---- */
  function renderMeta() {
    var o = os();
    var parts = [o.label, num(state.devices) + " devices", state.arch === "aio" ? "All-in-One" : "Distributed"];
    if (state.web) parts.push("Web Console");
    if (state.repo) parts.push("Local repository");
    $("resultMeta").textContent = parts.join(" · ");
  }

  function renderAlerts(o, tier) {
    var box = $("alerts");
    box.textContent = "";
    var d = state.devices, list = [];
    var N = d;
    if (state.platform === "win" && d >= 10000) list.push({ text: o.alerts.sqlExpress, src: "92403", danger: true });
    if (d > 10000) {
      list.push({
        text: o.alerts.dps.replace("{acc}", Math.floor(N / 10000) + 1).replace("{rec}", Math.floor(N / 5000) + 2).replace("{ws}", Math.max(3, Math.floor(N / 300) + 1)),
        src: "154282"
      });
    }
    if (state.arch === "aio" && ((state.platform === "linux" && d > 30000) || (state.platform === "win" && d > 10000))) list.push({ text: o.alerts.aio, src: "92567" });
    if ((state.platform === "linux" && d > 50000) || (state.platform === "win" && d > 100000)) list.push({ text: o.alerts.hierarchy, src: "92567", danger: true });
    list.forEach(function (a) {
      var n = el("div", "alert" + (a.danger ? " danger" : ""));
      n.appendChild(document.createTextNode(a.text));
      n.appendChild(el("span", "src", "Kaspersky doc " + a.src));
      box.appendChild(n);
    });
  }
  function renderCards(o) {
    var box = $("cards");
    box.textContent = "";
    var d = Math.min(state.devices, o.cap), tier = tierFor(d), aio = state.arch === "aio";
    var repoTag = state.repo ? " + ≈50–100 GB" : "";

    /* 1. Administration Server (or combined host) */
    var spec = aio ? tier.com : tier.as;
    var c1 = card("Administration Server" + (aio ? " (combined host)" : ""), aio ? tier.name : null);
    var kv1 = el("dl", "kv");
    kv1.appendChild(row("CPU", cpuText(spec, o), spec.official));
    kv1.appendChild(row("RAM", spec.ram, spec.official, "GB"));
    var diskRow = row("Disk", fmtGB(spec.disk) + repoTag, spec.official && !state.repo, spec.diskKind || "");
    kv1.appendChild(diskRow);
    if (state.platform === "linux") kv1.appendChild(row("Swap", "≥ " + (spec.ram * 1.5).toFixed(1), true, "GB"));
    if (aio) kv1.appendChild(row("DBMS", dbmsEngine().name, true, "", true));
    c1.appendChild(kv1);
    if (state.platform === "linux") {
      foot(c1, o.mount, "");
      foot(c1, o.iops);
      foot(c1, o.notes.kes);
    } else {
      foot(c1, "Sync interval: " + syncMinutes() + " min. " + o.notes.sync);
      foot(c1, o.notes.vpm);
      foot(c1, o.notes.asMin);
    }
    if (state.repo) foot(c1, "Local update & installation package repository adds ≈ 50–100 GB extra disk on the Administration Server.");
    box.appendChild(c1);

    /* 2. DBMS host */
    if (!aio) {
      var c2 = card("DBMS host", tier.name);
      var kv2 = el("dl", "kv");
      kv2.appendChild(row("Engine", dbmsEngine().name, true, "", true));
      if (tier.db.bundled) {
        foot(c2, "Bundled with the Administration Server — SQL Server Express, local instance.");
      } else {
        kv2.appendChild(row("CPU", cpuText(tier.db, o), tier.db.official));
        kv2.appendChild(row("RAM", tier.db.ram, tier.db.official, "GB"));
        kv2.appendChild(row("Disk", fmtGB(tier.db.disk), tier.db.official, tier.db.diskKind || ""));
        c2.appendChild(kv2);
      }
      if (state.platform === "linux") {
        foot(c2, o.dbms.versions);
        foot(c2, o.dbms.alts);
        if (dbmsEngine().note) foot(c2, dbmsEngine().note);
        foot(c2, o.notes.dbData);
      } else {
        foot(c2, o.dbms.versions);
        foot(c2, o.dbms.alts);
        foot(c2, o.dbms.remoteDb);
        foot(c2, o.notes.dbData);
      }
      box.appendChild(c2);
    }

    /* 3. Web Console Server */
    if (state.web) {
      var w = o.web;
      var c3 = card("Web Console Server", state.platform === "linux" ? "required" : null);
      var kv3 = el("dl", "kv");
      kv3.appendChild(row("CPU", cpuText(w, o), w.official));
      kv3.appendChild(row("RAM", w.ram, w.official, "GB"));
      kv3.appendChild(row("Disk", fmtGB(w.disk), w.official));
      kv3.appendChild(row("Port", "8080 TCP (TLS)", true, "", true));
      c3.appendChild(kv3);
      foot(c3, w.mount);
      foot(c3, w.os);
      foot(c3, w.browser);
      box.appendChild(c3);
    }
  }

  function portRows(o) {
    var groups = [], win = state.platform === "win", aio = state.arch === "aio";
    groups.push({ label: "Administration Server", rows: D.ports.core });
    if (win) groups.push({ label: "Administration Console", rows: D.ports.winConsole });
    if (state.web) {
      groups.push({ label: "Web Console", rows: D.ports.web });
      if (!win) {
        groups.push({ label: "Web Console — IAM", rows: D.ports.webLinux });
        groups.push({ label: "Web Console — localhost only", rows: [D.ports.webLocal] });
      }
    }
    if (!aio) groups.push({ label: "DBMS host", rows: [D.ports.dbms[state.platform]] });
    groups.push({ label: "Optional / conditional", rows: D.ports.optional.filter(function (r) { return !(r.winOnly && !win); }) });
    return groups;
  }

  function renderPorts() {
    var tb = $("ports").querySelector("tbody");
    tb.textContent = "";
    portRows().forEach(function (g) {
      var gr = el("tr", "grp");
      var gc = el("td", null, g.label);
      gc.colSpan = 3;
      gr.appendChild(gc);
      tb.appendChild(gr);
      g.rows.forEach(function (p) {
        var tr = el("tr");
        tr.appendChild(el("td", null, p.port));
        tr.appendChild(el("td", null, p.proto));
        tr.appendChild(el("td", null, p.purpose));
        tb.appendChild(tr);
      });
    });
  }

  function render() {
    var o = os(), d = state.devices;
    var capped = Math.min(d, o.cap);
    renderMeta();
    renderAlerts(o, tierFor(capped));
    renderCards(o);
    renderPorts();
    $("resultMeta").title = d > o.cap ? "Capped at " + num(o.cap) + " devices for this platform." : "";
  }

  /* ---- markdown summary ---- */
  function buildMarkdown() {
    var o = os(), d = state.devices, tier = tierFor(d), aio = state.arch === "aio";
    var L = [];
    L.push("# KSC Sizing Summary");
    L.push("");
    L.push("- Platform: " + o.label);
    L.push("- Managed devices: " + num(d));
    L.push("- Architecture: " + (aio ? "All-in-One" : "Distributed"));
    L.push("- Components: " + (state.web ? "Web Console" : "no Web Console") + (state.repo ? ", local repository" : ""));
    L.push("");
    var spec = aio ? tier.com : tier.as;
    L.push("## Administration Server" + (aio ? " (combined host)" : ""));
    L.push("- CPU: " + cpuText(spec, o) + (spec.official ? "" : " (est.)"));
    L.push("- RAM: " + spec.ram + " GB" + (spec.official ? "" : " (est.)"));
    L.push("- Disk: " + fmtGB(spec.disk) + (spec.diskKind ? " " + spec.diskKind : "") + (spec.official ? "" : " (est.)"));
    if (state.platform === "linux") L.push("- Swap: ≥ " + (spec.ram * 1.5).toFixed(1) + " GB");
    if (aio) L.push("- DBMS: " + dbmsEngine().name);
    if (state.repo) L.push("- Local repository: ≈ 50–100 GB extra disk (est.)");
    L.push("- Notes: " + (state.platform === "linux" ? o.mount + " " + o.iops + " " + o.notes.kes : "Sync interval " + syncMinutes() + " min. " + o.notes.vpm));
    L.push("");
    if (!aio) {
      L.push("## DBMS host");
      L.push("- Engine: " + dbmsEngine().name);
      if (tier.db.bundled) L.push("- Bundled with the Administration Server (SQL Server Express, local)");
      else {
        L.push("- CPU: " + cpuText(tier.db, o) + (tier.db.official ? "" : " (est.)"));
        L.push("- RAM: " + tier.db.ram + " GB" + (tier.db.official ? "" : " (est.)"));
        L.push("- Disk: " + fmtGB(tier.db.disk) + (tier.db.diskKind ? " " + tier.db.diskKind : "") + (tier.db.official ? "" : " (est.)"));
      }
      L.push("");
    }
    if (state.web) {
      var w = o.web;
      L.push("## Web Console Server");
      L.push("- CPU: " + cpuText(w, o));
      L.push("- RAM: " + w.ram + " GB");
      L.push("- Disk: " + fmtGB(w.disk));
      L.push("- Port: 8080 TCP (TLS)");
      L.push("- Data: " + w.mount);
      L.push("");
    }
    var alerts = $("alerts").querySelectorAll(".alert");
    if (alerts.length) {
      L.push("## Alerts");
      Array.prototype.forEach.call(alerts, function (a) {
        var src = a.querySelector(".src");
        var txt = a.firstChild ? a.firstChild.textContent : a.textContent;
        L.push("- " + txt + (src ? " [" + src.textContent + "]" : ""));
      });
      L.push("");
    }
    L.push("## Firewall ports");
    L.push("");
    L.push("| Port | Protocol | Purpose |");
    L.push("| --- | --- | --- |");
    portRows().forEach(function (g) {
      L.push("| **" + g.label + "** | | |");
      g.rows.forEach(function (p) {
        L.push("| " + p.port + " | " + p.proto + " | " + p.purpose + " |");
      });
    });
    L.push("");
    L.push("Generated with the KSC Sizing Calculator — verify against official Kaspersky docs:");
    D.meta.sources.forEach(function (s) { L.push("- " + s.label + ": " + s.url); });
    return L.join("\n");
  }

  /* ---- wire up ---- */
  function syncSlider() {
    var r = $("devicesRange");
    r.value = String(nearestIndex(state.devices));
    var pct = (Number(r.value) / (VALUES.length - 1)) * 100;
    r.style.setProperty("--fill", pct + "%");
  }
  function syncNumber() {
    $("devicesNumber").value = state.devices;
  }
  function setDevices(n) {
    state.devices = Math.max(1, Math.min(100000, Math.round(n) || 1));
    syncNumber();
    syncSlider();
    render();
  }

  function renderPresets() {
    var box = $("presets");
    box.textContent = "";
    D.presets.forEach(function (p) {
      var b = el("button", "chip", p.label);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.devices === p.value));
      b.addEventListener("click", function () { setDevices(p.value); renderPresets(); });
      box.appendChild(b);
    });
  }
  function refreshPresetState() {
    var chips = $("presets").querySelectorAll(".chip");
    Array.prototype.forEach.call(chips, function (b, i) {
      b.setAttribute("aria-pressed", String(state.devices === D.presets[i].value));
    });
  }

  function applyPlatformUI() {
    var linux = state.platform === "linux";
    var wc = $("webConsole");
    // Linux: Web Console is the only console, so it is required and locked on.
    wc.disabled = linux;
    if (linux) { wc.checked = true; state.web = true; }
    $("webNote").textContent = linux ? "Required on Linux — Web Console is the only console." : "Optional on Windows — the MMC console is also available.";
    syncSlider();
  }

  function init() {
    /* sources / refs */
    var s = $("sources"), r = $("refs");
    D.meta.sources.forEach(function (x) {
      var li = el("li"), a = el("a", null, x.label);
      a.href = x.url; a.target = "_blank"; a.rel = "noopener";
      li.appendChild(a); s.appendChild(li);
    });
    D.meta.refs.forEach(function (x) {
      var li = el("li"), a = el("a", null, x.label);
      a.href = x.url; a.target = "_blank"; a.rel = "noopener";
      li.appendChild(a); r.appendChild(li);
    });

    /* platform */
    document.querySelectorAll('input[name="platform"]').forEach(function (rad) {
      rad.addEventListener("change", function () {
        state.platform = rad.value;
        applyPlatformUI();
        render();
      });
    });
    /* architecture */
    document.querySelectorAll('input[name="arch"]').forEach(function (rad) {
      rad.addEventListener("change", function () {
        state.arch = rad.value;
        render();
      });
    });
    /* web console + repo */
    $("webConsole").addEventListener("change", function (e) { state.web = e.target.checked; render(); });
    $("repo").addEventListener("change", function (e) { state.repo = e.target.checked; render(); });

    /* slider + number */
    var range = $("devicesRange");
    range.max = String(VALUES.length - 1);
    range.addEventListener("input", function () {
      state.devices = VALUES[Number(range.value)];
      syncNumber();
      var pct = (Number(range.value) / (VALUES.length - 1)) * 100;
      range.style.setProperty("--fill", pct + "%");
      refreshPresetState();
      render();
    });
    var numberInput = $("devicesNumber");
    numberInput.addEventListener("input", function () {
      var n = parseInt(numberInput.value, 10);
      if (!isNaN(n)) { state.devices = Math.max(1, Math.min(100000, n)); syncSlider(); refreshPresetState(); render(); }
    });
    numberInput.addEventListener("blur", function () { if (isNaN(parseInt(numberInput.value, 10))) syncNumber(); });

    /* theme */
    var toggle = $("themeToggle");
    function paintTheme() {
      var light = document.documentElement.dataset.theme === "light";
      toggle.setAttribute("aria-pressed", String(light));
      toggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    }
    toggle.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("ksc-theme", next);
      paintTheme();
    });
    paintTheme();

    /* copy */
    var copyBtn = $("copyBtn");
    copyBtn.addEventListener("click", function () {
      var text = buildMarkdown();
      function done() {
        var old = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(function () { copyBtn.textContent = old; }, 1400);
      }
      function fallback() {
        var ta = el("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* copy blocked; nothing else to do */ }
        document.body.removeChild(ta);
        done();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else fallback();
    });
    $("printBtn").addEventListener("click", function () { window.print(); });

    /* first paint */
    renderPresets();
    applyPlatformUI();
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();