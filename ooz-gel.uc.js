// OozAmp Gel for Zen 1.1: gooey tab drags and the living vat (a Sine mod script).
// Pull a tab out of the sidebar and it stretches like taffy, a bead of goo
// carrying the OozAmp skull riding the strand; past the snap distance it
// breaks and the bead falls away as a droplet. Zen still does the real work
// (reordering, dropping into a new window); this only draws the goo.
//
// Cost: nothing while idle. While a tab is being pulled: one SVG path set and
// a few transforms per frame, on one overlay layer. No blur, no loops.
(() => {
  "use strict";
  if (window.__oozGel) {
    return;
  }
  window.__oozGel = true;
  if (document.documentElement?.getAttribute("zen-little-window") === "true") {
    return;
  }

  const HTML = "http://www.w3.org/1999/xhtml";
  const SVG = "http://www.w3.org/2000/svg";
  const SKULL = "data:image/png;base64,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";
  const DROPS = ["M0.1,-6C1.4,-1.8 4.6,2.8 4.6,5.6A4.6,4.2 0 0 1 -4.6,5.5C-4.6,3.2 -1.9,-2.4 0.6,-6Z", "M0.4,-6C1.6,-1.8 5.0,1.8 5.0,6.1A5.0,4.6 0 0 1 -5.0,6.4C-5.0,2.5 -1.3,-1.7 -0.5,-6Z", "M0.1,-6C1.4,-2.8 5.4,3.2 5.4,6.0A5.4,5.0 0 0 1 -5.4,6.2C-5.4,3.3 -1.3,-1.3 -0.1,-6Z", "M-0.1,-6C2.1,-1.4 5.5,1.7 5.5,5.6A5.5,5.0 0 0 1 -5.5,5.7C-5.5,3.4 -1.7,-1.8 -0.2,-6Z", "M-0.1,-6C1.4,-1.9 5.0,2.7 5.0,6.4A5.0,4.6 0 0 1 -5.0,6.2C-5.0,3.4 -1.2,-1.2 0.2,-6Z", "M0.4,-6C2.2,-1.4 4.5,2.6 4.5,6.2A4.5,4.1 0 0 1 -4.5,5.7C-4.5,3.2 -1.5,-2.3 -0.5,-6Z"];
  const DEBUG = () => pref("mod.oozamp.debug", false);
  const log = (...a) => DEBUG() && console.log("[OozAmp Gel]", ...a);

  // ---------------------------------------------------------------- settings
  function pref(name, fallback) {
    try {
      const P = Services.prefs;
      switch (P.getPrefType(name)) {
        case P.PREF_BOOL: return P.getBoolPref(name);
        case P.PREF_INT: return P.getIntPref(name);
        case P.PREF_STRING: return P.getStringPref(name);
      }
    } catch (e) {
      /* no such setting yet: use the default */
    }
    return fallback;
  }
  const settings = () => ({
    on: !pref("mod.oozamp.no_taffy", false),
    snap: Math.min(400, Math.max(50, parseInt(pref("mod.oozamp.snap_distance", "90"), 10) || 90)),
    skull: String(pref("mod.oozamp.skull_ride", "always")),
  });
  // ---------------------------------------------------------------- tab style
  // The "Tab style" setting is a dropdown, which CSS can't read, so mirror it onto
  // the window: chrome.css draws the Vat monitor or the Melted column from it.
  const TAB_STYLES = ["monitor", "melted"];
  const RETIRED_TAB_STYLES = { ribcage: "melted" };   // the Ribcage column became the Melted column in 1.3.0
  function applyTabStyle() {
    let v = String(pref("mod.oozamp.tab_style", "goo"));
    v = RETIRED_TAB_STYLES[v] || v;
    log("tab style:", v);
    if (TAB_STYLES.includes(v)) {
      document.documentElement.setAttribute("ooz-tabs", v);
    } else {
      document.documentElement.removeAttribute("ooz-tabs");      // Goo, the look the mod always had
    }
  }
  applyTabStyle();
  try {
    const tabStyleWatch = { observe: applyTabStyle };
    Services.prefs.addObserver("mod.oozamp.tab_style", tabStyleWatch);
    window.addEventListener("unload", () => Services.prefs.removeObserver("mod.oozamp.tab_style", tabStyleWatch), { once: true });
  } catch (e) {
    /* can't watch the setting: it still applies on the next start */
  }
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------- overlay layer
  let layer = null;
  let svg = null;
  function ensureLayer() {
    if (layer?.isConnected) {
      return;
    }
    layer = document.createElementNS(HTML, "div");
    layer.id = "ooz-goo-layer";
    layer.setAttribute("style", "position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden;");
    svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("style", "position:fixed;inset:0;width:100vw;height:100vh;overflow:visible;pointer-events:none;");
    const defs = document.createElementNS(SVG, "defs");
    const clip = document.createElementNS(SVG, "clipPath");
    clip.id = "ooz-rimclip";
    const cp = document.createElementNS(SVG, "path");
    cp.setAttribute("clip-rule", "evenodd");
    clip.appendChild(cp);
    defs.appendChild(clip);
    svg.appendChild(defs);
    layer.appendChild(svg);
    document.documentElement.appendChild(layer);
  }
  const cssVar = (name, fallback) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

  // a blank picture for the system drag image while we draw our own blob
  let blank = null;
  function blankImage() {
    if (!blank?.isConnected) {
      blank = document.createElementNS(HTML, "div");
      blank.setAttribute("style", "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;");
      document.documentElement.appendChild(blank);
    }
    return blank;
  }
  for (const name of ["setDragImage", "updateDragImage"]) {
    const original = DataTransfer.prototype[name];
    if (typeof original !== "function") {
      continue;
    }
    DataTransfer.prototype[name] = function (node, x, y) {
      if (drag && !drag.done) {
        return original.call(this, blankImage(), 0, 0);
      }
      return original.call(this, node, x, y);
    };
  }

  // ---------------------------------------------------------------- shapes
  const f1 = (n) => n.toFixed(1);
  function neckPath(ax, ay, bx, by, wa, wb, h) {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const mx = (ax + bx) / 2, my = (ay + by) / 2, k = 2 * h - (wa + wb) / 4;
    return `M${f1(ax + nx * wa / 2)},${f1(ay + ny * wa / 2)}Q${f1(mx + nx * k)},${f1(my + ny * k)} ${f1(bx + nx * wb / 2)},${f1(by + ny * wb / 2)}` +
      `L${f1(bx - nx * wb / 2)},${f1(by - ny * wb / 2)}Q${f1(mx - nx * k)},${f1(my - ny * k)} ${f1(ax - nx * wa / 2)},${f1(ay - ny * wa / 2)}Z`;
  }
  const pt = (p) => `${f1(p.x)},${f1(p.y)}`;
  // one side of a strand from p to q: leaves p's edge tangentially (flare), pinches, flares into q
  function strandSide(p, q, wp, wq, fp, fq, h) {
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const P = (o, s, t) => ({ x: o.x + nx * s + ux * t, y: o.y + ny * s + uy * t });
    fp = Math.min(fp, L * 0.3); fq = Math.min(fq, L * 0.3);
    const M = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
    const p0 = P(p, wp / 2 + fp, 0), p1 = P(p, wp / 2, fp * 1.2), mid = P(M, h, 0), q1 = P(q, wq / 2, -fq * 1.2), q0 = P(q, wq / 2 + fq, 0);
    return {
      start: p0, end: q0,
      d: `C${pt(P(p, wp / 2 + fp * 0.3, 0))} ${pt(P(p, wp / 2, fp * 0.55))} ${pt(p1)}` +
         `C${pt(P(p1, 0, L * 0.18))} ${pt(P(mid, 0, -L * 0.16))} ${pt(mid)}` +
         `C${pt(P(mid, 0, L * 0.16))} ${pt(P(q1, 0, -L * 0.18))} ${pt(q1)}` +
         `C${pt(P(q, wq / 2, -fq * 0.55))} ${pt(P(q, wq / 2 + fq * 0.3, 0))} ${pt(q0)}`,
      inside: (o, s, t) => P(o, s, t),
    };
  }
  function gooLink(a, b, wa, wb, h, fa, fb) {
    const s1 = strandSide(a, b, wa, wb, fa, fb, h);     // one side, a -> b
    const s2 = strandSide(b, a, wb, wa, fb, fa, h);     // other side, b -> a
    const qa = s1.inside(b, 0, 2), pa = s1.inside(a, 0, -2);
    const fill = `M${pt(s1.start)}${s1.d}L${pt(qa)}L${pt(s2.start)}${s2.d}L${pt(pa)}Z`;
    const rim = `M${pt(s1.start)}${s1.d}M${pt(s2.start)}${s2.d}`;
    return { fill, rim };
  }
  // where a strand meets a blob-shaped box: flat top/bottom edges, or tucked inside the rounded ends
  function edgeAnchor(r, toward) {
    const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, w = r.right - r.left, hgt = r.bottom - r.top;
    const dx = (toward.x - cx) / (w / 2), dy = (toward.y - cy) / (hgt / 2);
    if (Math.abs(dy) >= Math.abs(dx)) {
      const pad = Math.min(w / 2, 34);
      return { x: Math.min(Math.max(toward.x, r.left + pad), r.right - pad), y: dy < 0 ? r.top + 1 : r.bottom - 1, inset: 1, cap: 40 };
    }
    const inset = Math.min(hgt / 2, 18);
    return { x: dx < 0 ? r.left + inset : r.right - inset, y: cy, inset, cap: hgt / 2 - 3 };
  }
  const rrect = (r, rad) => {
    const x = r.left, y = r.top, w = r.right - r.left, h = r.bottom - r.top, k = Math.min(rad, w / 2, h / 2);
    return `M${f1(x + k)},${f1(y)}H${f1(x + w - k)}A${k},${k} 0 0 1 ${f1(x + w)},${f1(y + k)}V${f1(y + h - k)}A${k},${k} 0 0 1 ${f1(x + w - k)},${f1(y + h)}` +
      `H${f1(x + k)}A${k},${k} 0 0 1 ${f1(x)},${f1(y + h - k)}V${f1(y + k)}A${k},${k} 0 0 1 ${f1(x + k)},${f1(y)}Z`;
  };
  function setRimClip(...boxes) {
    const cp = svg?.querySelector("#ooz-rimclip path");
    if (cp) {
      cp.setAttribute("d", `M-9999,-9999H9999V9999H-9999Z${boxes.map((b) => rrect(b, 16)).join("")}`);
    }
  }
  // the whole strand between home tab and blob
  function strandFor(d, tabBox, ghostBox, gx, gy) {
    const a = edgeAnchor(tabBox, { x: gx, y: gy });
    const b = edgeAnchor(ghostBox, a);
    // no strand while the blob still overlaps its tab, and only measure forwards
    const gapX = Math.max(ghostBox.left - tabBox.right, tabBox.left - ghostBox.right);
    const gapY = Math.max(ghostBox.top - tabBox.bottom, tabBox.top - ghostBox.bottom);
    const tcx = (tabBox.left + tabBox.right) / 2, tcy = (tabBox.top + tabBox.bottom) / 2;
    const forwards = (b.x - a.x) * (gx - tcx) + (b.y - a.y) * (gy - tcy) > 0;
    const dist = gapX <= 0 && gapY <= 0 || !forwards ? 0 : Math.max(0, Math.hypot(b.x - a.x, b.y - a.y) - a.inset - b.inset);
    const t = Math.min(1, dist / d.S.snap);
    const fl = 9 * (1 - 0.35 * t), h = 1 + 7 * Math.pow(1 - t, 1.5);
    const wa = Math.max(4, Math.min(2 * (a.cap - fl), d.h * (0.62 - 0.34 * t)));
    const wb = Math.max(4, Math.min(2 * (b.cap - fl), d.h * (0.6 - 0.3 * t)));
    const link = gooLink(a, b, wa, wb, h, fl, fl);
    return { a, b, dist, t, link, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
  }
  const circle = (x, y, r) => `M${f1(x - r)},${f1(y)}a${f1(r)},${f1(r)} 0 1 0 ${f1(2 * r)},0a${f1(r)},${f1(r)} 0 1 0 ${f1(-2 * r)},0Z`;
  function makePaths(fill, rim) {
    const mk = (stroke) => {
      const p = document.createElementNS(SVG, "path");
      p.setAttribute("fill", fill);
      if (stroke) {
        p.setAttribute("stroke", rim);
        p.setAttribute("stroke-width", "3");
        p.setAttribute("stroke-linejoin", "round");
      }
      svg.appendChild(p);
      return p;
    };
    // outlines underneath, fills on top: one merged outline around neck + bead
    const o = { neckO: mk(true), beadO: mk(true), neck: mk(false), bead: mk(false) };
    o.neckO.setAttribute("fill", "none");
    o.neckO.setAttribute("stroke-width", "2");
    o.neckO.setAttribute("clip-path", "url(#ooz-rimclip)");
    o.neck.setAttribute("clip-path", "url(#ooz-rimclip)");   // the strand emerges from the tab edge
    o.set = (neck, bead, rim) => {
      o.neckO.setAttribute("d", rim ?? neck); o.neck.setAttribute("d", neck);
      o.beadO.setAttribute("d", bead); o.bead.setAttribute("d", bead);
    };
    o.remove = () => [o.neckO, o.beadO, o.neck, o.bead].forEach((p) => p.remove());
    return o;
  }

  function droplet(x, y, color, fall, withSkull, quick) {
    ensureLayer();
    const d = document.createElementNS(HTML, "div");
    d.className = "ooz-drop" + (withSkull ? " big" : "");
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    const inner = document.createElementNS(HTML, "div");
    inner.style.setProperty("--fall", `${fall}px`);
    inner.style.rotate = `${(Math.random() * 20 - 10).toFixed(0)}deg`;
    const s = document.createElementNS(SVG, "svg");
    s.setAttribute("viewBox", "-7 -6 14 18");
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", DROPS[Math.floor(Math.random() * DROPS.length)]);
    p.setAttribute("fill", color);
    s.appendChild(p);
    inner.appendChild(s);
    if (withSkull) {
      const img = document.createElementNS(HTML, "img");
      img.src = SKULL;
      img.style.rotate = `${(Math.random() * 40 - 20).toFixed(0)}deg`;
      inner.appendChild(img);
    }
    d.appendChild(inner);
    layer.appendChild(d);
    // short-lived: it lands, then fades, so it never sits over text for long
    setTimeout(() => (d.style.opacity = "0"), quick ? 380 : 1100);
    setTimeout(() => d.remove(), quick ? 950 : 1700);
  }

  function pulse(el, attr, ms = 600) {
    if (!el) {
      return;
    }
    el.removeAttribute(attr);
    void el.getBoundingClientRect();
    el.setAttribute(attr, "true");
    setTimeout(() => el.removeAttribute(attr), ms);
  }

  // ---------------------------------------------------------------- the drag
  let drag = null;

  const tabFrom = (event) => {
    for (const start of [event.explicitOriginalTarget, event.originalTarget, event.target]) {
      let node = start;
      while (node) {
        if (node.classList?.contains("tabbrowser-tab")) {
          return node;
        }
        node = node.parentElement || node.getRootNode?.()?.host;
      }
    }
    return null;
  };
  const pointOf = (e) => ({
    x: e.clientX || (e.screenX ? e.screenX - window.mozInnerScreenX : 0),
    y: e.clientY || (e.screenY ? e.screenY - window.mozInnerScreenY : 0),
  });
  const sidebarBox = () => document.getElementById("navigator-toolbox")?.getBoundingClientRect();

  function begin(event) {
    const S = settings();
    if (!S.on || reducedMotion()) {
      return;
    }
    const tab = tabFrom(event);
    if (!tab || tab.hasAttribute("zen-essential") || tab.hasAttribute("zen-glance-tab") || tab.hasAttribute("pinned")) {
      return;
    }
    if (window.gBrowser?.selectedTabs?.length > 1 && tab.hasAttribute("multiselected")) {
      return; // several tabs at once: leave it to Zen
    }
    ensureLayer();
    const p = pointOf(event);
    const box = tab.getBoundingClientRect();
    const selected = tab.hasAttribute("selected");
    const fill = cssVar(selected ? "--ooz-sel" : "--ooz-tab", selected ? "#CCFF00" : "#3a6c00");
    const ghost = document.createElementNS(HTML, "div");
    ghost.className = "ooz-ghost";
    if (selected) {
      ghost.setAttribute("selected", "true");
    }
    ghost.style.setProperty("--ooz-ghost-fill", fill);
    // split-view tabs are half width: give the blob a normal tab's width
    const listW = document.getElementById("tabbrowser-tabs")?.getBoundingClientRect().width || box.width;
    const blobW = Math.min(260, Math.max(box.width, listW - 8));
    ghost.style.width = `${blobW}px`;
    ghost.style.height = `${box.height}px`;
    ghost.style.opacity = "0";
    const icon = tab.querySelector(".tab-icon-image")?.src || tab.getAttribute("image");
    if (icon) {
      const img = document.createElementNS(HTML, "img");
      img.src = icon;
      ghost.appendChild(img);
    }
    const label = document.createElementNS(HTML, "span");
    label.textContent = tab.label || tab.getAttribute("label") || "";
    ghost.appendChild(label);
    layer.appendChild(ghost);
    const skull = document.createElementNS(HTML, "img");
    skull.className = "ooz-skull";
    skull.src = SKULL;
    layer.appendChild(skull);
    const ride = S.skull === "always" || (S.skull === "sometimes" && Math.random() < 0.34);
    drag = {
      tab, ghost, skull, ride, fill, S,
      rim: cssVar("--ooz-taffy-rim", "rgba(204,255,0,.7)"),
      drop: cssVar("--ooz-drop", "#CCFF00"),
      paths: null,
      p, c: { ...p },
      offset: { x: p.x - (box.left + box.width / 2), y: p.y - (box.top + box.height / 2) },
      w: blobW, h: box.height,
      home: { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height },
      snapped: false, away: false, done: false, t: 0, len: 0, start: { ...p }, frameN: 0,
      skullRot: Math.random() * 50 - 25,
      lastOver: Date.now(), last: performance.now(), raf: 0,
    };
    drag.paths = makePaths(fill, drag.rim);
    drag.bg = tab.querySelector(".tab-background");
    log("drag start", label.textContent);
    drag.raf = requestAnimationFrame(frame);
  }

  function onOver(event) {
    if (!drag || drag.done) {
      return;
    }
    const p = pointOf(event);
    if (p.x || p.y) {
      drag.p = p;
      drag.lastOver = Date.now();
    }
  }

  // nearest point on a box to a point, pulled a little inside
  function anchorOn(r, p, inset = 6) {
    return {
      x: Math.min(Math.max(p.x, r.left + inset), r.right - inset),
      y: Math.min(Math.max(p.y, r.top + inset), r.bottom - inset),
    };
  }

  function frame(now) {
    if (!drag || drag.done) {
      return;
    }
    const d = drag;
    const dt = Math.min(64, now - d.last);
    d.last = now;
    const k = 1 - Math.pow(0.6, dt / 16.7);               // goo has a little lag
    d.c.x += (d.p.x - d.c.x) * k;
    d.c.y += (d.p.y - d.c.y) * k;

    const tabBox = d.home;                                // Zen may lift the tab out of the list (split view)
    const side = sidebarBox();
    if (!tabBox) {
      d.raf = requestAnimationFrame(frame);
      return;
    }
    d.away = !!side && (d.p.x > side.right - 4 || d.p.x < side.left + 4);
    // where the blob wants to be: inside the sidebar it slides along the tab column
    // (held by its grab point); outside it's pulled by its near end
    const homeCx = tabBox.left + tabBox.width / 2;
    // blend smoothly between the two over the last stretch of the column, so there's no jump at the edge
    let tx, ty = d.c.y - d.offset.y;
    const tIn = homeCx + (d.c.x - d.offset.x - homeCx) * 0.4;
    if (side) {
      const toRight = d.p.x > side.left + side.width / 2;
      const tOut = d.c.x - (toRight ? 24 - d.w / 2 : d.w / 2 - 24);
      const out = toRight ? d.c.x - side.right : side.left - d.c.x;     // >0 past the edge
      const u = Math.min(1, Math.max(0, (out + 130) / 210));
      const bl = u * u * (3 - 2 * u);
      tx = tIn + (tOut - tIn) * bl;
    } else {
      tx = tIn;
    }
    d.g = d.g || { x: homeCx, y: tabBox.top + tabBox.height / 2 };
    d.g.x += (tx - d.g.x) * k;
    d.g.y += (ty - d.g.y) * k;
    const gx = d.g.x, gy = d.g.y;
    d.ox = d.c.x - gx;

    // show the blob once it has really left home
    const moved = Math.hypot(d.p.x - d.start.x, d.p.y - d.start.y) > 4;
    // Zen is offering to merge into a split view: shrink the blob out of the way so its preview shows
    if (d.frameN % 4 === 0 || d.mergeHost) {
      const fake = document.querySelector("zen-split-fake-tab");
      const host = fake?.closest(".tabbrowser-tab") || null;
      if (host !== d.mergeHost) {
        d.mergeHost?.removeAttribute("ooz-merge");
        host?.setAttribute("ooz-merge", "true");
        d.mergeHost = host;
      }
    }
    const ms = d.mergeHost ? 0.5 : 1;
    d.ghost.style.opacity = moved ? (d.mergeHost ? "0.45" : "1") : "0";
    d.ghost.style.transform = `translate(${f1(gx - d.w / 2)}px,${f1(gy - d.h / 2)}px) scale(${ms})`;
    if (moved && !d.hollow) {
      d.hollow = true;
      d.tab.setAttribute("ooz-hollow", "true");
    }
    const ghostBox = { left: gx - d.w / 2, right: gx + d.w / 2, top: gy - d.h / 2, bottom: gy + d.h / 2 };

    // squeezing through the other tabs: the one it's over squishes, goo joins it to its neighbours
    squeeze(d, ghostBox);
    const hostBg = d.mergeHost?.querySelector(".tab-background");
    if (hostBg) {
      hostBg.style.scale = "";
    }

    if (d.snapped || d.mergeHost) {
      d.paths.set("", "");
      d.skull.style.opacity = "0";
      d.raf = requestAnimationFrame(frame);
      return;
    }
    const S = strandFor(d, tabBox, ghostBox, gx, gy);
    const a = S.a, b = S.b, dist = S.dist, t = S.t;
    d.t = t;
    d.len = dist;
    if (dist < 2) {
      d.paths.set("", "");
      d.skull.style.opacity = "0";
      d.raf = requestAnimationFrame(frame);
      return;
    }
    const mx = S.mid.x, my = S.mid.y;
    const rb = d.ride ? Math.max(0, Math.min(8.5, dist * 0.24)) : 0;
    setRimClip(tabBox, ghostBox);
    d.paths.set(S.link.fill, rb > 0.5 ? circle(mx, my, rb) : "", S.link.rim);
    if (d.ride) {
      const sz = rb / 8.5;
      d.skull.style.opacity = String(Math.max(0, Math.min(1, (dist - 16) / 22)) * 0.95);
      d.skull.style.transform = `translate(${f1(mx - 7.5)}px,${f1(my - 7.5)}px) rotate(${d.skullRot.toFixed(0)}deg) scale(${sz.toFixed(2)})`;
    }
    if (d.bg) {
      const ux = (b.x - a.x) / (dist || 1), uy = (b.y - a.y) / (dist || 1);
      d.bg.style.transformOrigin = Math.abs(uy) > Math.abs(ux) ? `50% ${uy < 0 ? 0 : 100}%` : `${ux < 0 ? 0 : 100}% 50%`;
      d.bg.style.scale = `${(1 + 0.07 * t * Math.abs(ux) - 0.03 * t * Math.abs(uy)).toFixed(3)} ${(1 + 0.12 * t * Math.abs(uy) - 0.06 * t * Math.abs(ux)).toFixed(3)}`;
    }
    d.mid = { x: mx, y: my };
    if (dist >= d.S.snap) {
      snap();
    }
    d.raf = requestAnimationFrame(frame);
  }

  // the other tabs the blob passes: read every rect first, then write styles
  function squeeze(d, gb) {
    if (!d.others || d.frameN++ % 20 === 0) {
      d.others = [...document.querySelectorAll("#tabbrowser-tabs .tabbrowser-tab:not([zen-essential])")]
        .filter((t) => t !== d.tab && t.isConnected)
        .map((t) => ({ t, bg: t.querySelector(".tab-background"), r: t.getBoundingClientRect() }))
        .filter((o) => o.r.height > 0);
    }
    const gh = gb.bottom - gb.top;
    let above = null, below = null;
    for (const o of d.others) {
      const r = o.r;
      const inColumn = gb.right > r.left + 10 && gb.left < r.right - 10;
      const over = inColumn ? Math.max(0, Math.min(gb.bottom, r.bottom) - Math.max(gb.top, r.top)) / Math.min(gh, r.height) : 0;
      if (o.bg) {
        // squish to make room as the blob pushes through
        const s = over > 0 ? `${(1 - 0.05 * over).toFixed(3)} ${(1 - 0.22 * over).toFixed(3)}` : "";
        if (o.bg.style.scale !== s) {
          o.bg.style.scale = s;
          o.squished = !!s;
        }
      }
      if (!inColumn) {
        continue;
      }
      const gapUp = gb.top - r.bottom, gapDown = r.top - gb.bottom;
      if (gapUp > -gh * 0.55 && gapUp < 22 && (!above || r.bottom > above.r.bottom)) {
        above = o;
      }
      if (gapDown > -gh * 0.55 && gapDown < 22 && (!below || r.top < below.r.top)) {
        below = o;
      }
    }
    // goo contacts: two short strands from the blob to each tab it's squeezing between
    const strands = [];
    const cx = (gb.left + gb.right) / 2, span = Math.min(gb.right - gb.left, 180) * 0.28;
    for (const [o, up] of [[above, true], [below, false]]) {
      if (!o || d.away) {
        continue;
      }
      const gap = up ? gb.top - o.r.bottom : o.r.top - gb.bottom;
      const w = Math.max(6, 22 - Math.max(0, gap) * 0.8), hh = Math.max(1.2, 6 - Math.max(0, gap) * 0.25);
      for (const sx of [cx - span, cx + span * 0.8]) {
        const y1 = up ? gb.top + 3 : gb.bottom - 3, y2 = up ? o.r.bottom - 3 : o.r.top + 3;
        strands.push(gooLink({ x: sx, y: y1 }, { x: sx, y: y2 }, w * 0.7, w * 0.7, hh, 5, 5).fill);
      }
    }
    if (!d.contact) {
      d.contact = makePaths(d.fill, d.rim);
    }
    d.contact.set(strands.join(""), "", "");
  }

  function releaseOthers(d) {
    for (const o of d.others || []) {
      if (o.bg && o.bg.style.scale) {
        o.bg.style.scale = "";
      }
    }
    d.contact?.remove();
    d.tab.removeAttribute("ooz-hollow");
  }

  function snap() {
    const d = drag;
    d.snapped = true;
    d.tab.removeAttribute("ooz-hollow");
    if (d.bg) {
      d.bg.style.scale = "";
    }
    d.paths.set("", "");
    d.skull.style.opacity = "0";
    const side = sidebarBox();
    const overPage = !!side && (d.mid.x > side.right || d.mid.x < side.left);   // never leave goo sitting on the page
    droplet(d.mid.x, d.mid.y, d.drop, 26 + Math.random() * 30, d.ride && d.len > 30, overPage);
    pulse(d.tab, "ooz-recoil");
    d.ghost.classList.remove("ooz-recoil");
    void d.ghost.offsetWidth;
    d.ghost.classList.add("ooz-recoil");
    log("snap");
  }

  function end() {
    if (!drag || drag.done) {
      return;
    }
    const d = drag;
    d.done = true;
    cancelAnimationFrame(d.raf);
    if (d.bg) {
      d.bg.style.scale = "";
    }
    releaseOthers(d);
    d.mergeHost?.removeAttribute("ooz-merge");
    d.skull.style.opacity = "0";
    const finish = () => {
      d.paths.remove();
      d.ghost.remove();
      d.skull.remove();
      if (drag === d) {
        drag = null;
      }
    };
    // the tab plops into place and its neighbours stick to it again
    const settle = () => {
      d.tab.removeAttribute("ooz-hollow");
      if (d.tab.isConnected) {
        pulse(d.tab, "ooz-plop");
        pulse(d.tab, "ooz-restick", 450);
        pulse(d.tab.previousElementSibling, "ooz-restick", 450);
      }
    };
    const fade = () => {
      d.paths.set("", "");
      d.ghost.style.opacity = "0";
      setTimeout(() => { settle(); finish(); }, 160);
    };
    const shown = d.g && d.ghost.style.opacity === "1";
    if (!shown || reducedMotion()) {
      fade();
      return;
    }
    // hold the blob where it was dropped until Zen has moved the tab, then pull it into the new place
    const g0 = { x: d.g.x, y: d.g.y };
    const home = d.home;
    const waitStart = performance.now();
    d.paths.set("", "");
    d.tab.setAttribute("ooz-hollow", "true");
    const sizeOf = () => (d.tab.isConnected ? d.tab.getBoundingClientRect() : null);
    const wait = () => {
      const r = sizeOf();
      const moved = r && r.width && (Math.abs(r.top - home.top) > 2 || Math.abs(r.left - home.left) > 2);
      if (moved || performance.now() - waitStart > 260) {
        if (!r || !r.width) {
          fade();                        // torn off into a new window, or gone
          return;
        }
        retract(r);
      } else {
        requestAnimationFrame(wait);
      }
    };
    const retract = (first) => {
      let tb = first;
      const start = performance.now(), dur = 380;
      const step = (now) => {
        const live = sizeOf();
        if (live && live.width) {
          tb = live;                     // keep following it if Zen is still settling it
        }
        const tx = tb.left + tb.width / 2, ty = tb.top + tb.height / 2;
        const k = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        const gx = g0.x + (tx - g0.x) * e, gy = g0.y + (ty - g0.y) * e;
        const s = 1 - 0.6 * e;                           // the blob shrinks as it's sucked in
        d.ghost.style.transform = `translate(${f1(gx - d.w / 2)}px,${f1(gy - d.h / 2)}px) scale(${s.toFixed(3)}, ${(s * (1 + 0.25 * Math.sin(k * Math.PI))).toFixed(3)})`;
        d.ghost.style.opacity = String(Math.min(1, 1.7 * (1 - k)).toFixed(2));
        const g = { left: gx - (d.w * s) / 2, right: gx + (d.w * s) / 2, top: gy - (d.h * s) / 2, bottom: gy + (d.h * s) / 2 };
        const S = strandFor(d, tb, g, gx, gy);
        setRimClip(tb, g);
        d.paths.set(S.dist > 1 ? S.link.fill : "", "", S.dist > 1 ? S.link.rim : "");
        if (k < 1) {
          requestAnimationFrame(step);
        } else {
          settle();
          finish();
        }
      };
      requestAnimationFrame(step);
    };
    requestAnimationFrame(wait);
  }

  window.addEventListener("dragstart", (e) => {
    try {
      if (drag) {
        end();
      }
      begin(e);
    } catch (err) {
      console.error("[OozAmp Gel] drag start", err);
      drag = null;
    }
  }, true);
  window.addEventListener("dragover", onOver, true);
  window.addEventListener("drop", end, true);
  window.addEventListener("dragend", end, true);
  // the pointer left the window mid-drag (heading for a new window): let it snap
  window.addEventListener("dragleave", (e) => {
    if (drag && !drag.done && !e.relatedTarget && !drag.snapped && drag.away) {
      drag.mid = drag.mid || { ...drag.c };
      snap();
    }
  }, true);
  // safety net: a drag that ended without telling us
  window.addEventListener("mousemove", (e) => {
    if (drag && !drag.done && e.buttons === 0 && Date.now() - drag.lastOver > 400) {
      end();
    }
  }, true);

  // ---------------------------------------------------------------- the vat
  // Bubbles rise and skulls bob in the open gel at the bottom of the sidebar;
  // now and then a bubble pops, a skull turns over or a sewer pipe drips.
  // Transform/opacity only; nothing runs while Zen isn't the focused window.
  const VAT = { front: "data:image/webp;base64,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", mid: "data:image/webp;base64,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", deep: "data:image/webp;base64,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" };
  const TIPS = {"0": [43.05, 87.13, 3.16], "1": [38.99, 87.94, 2.76], "2": [35.08, 86.02, 3.3], "3": [39.56, 83.61, 3.36], "4": [42.86, 83.2, 2.82], "5": [38.94, 84.08, 2.79], "6": [41.14, 87.87, 3.3]};
  const PIPE_ORDER = [0, 5, 2, 7, 4, 1, 6, 3];
  const R = (a, b) => a + Math.random() * (b - a);
  const focused = () => document.hasFocus() && !document.hidden;
  const floatLayer = () => document.getElementById("ooz-float");

  function buildFloat() {
    if (pref("mod.oozamp.no_float", false) || floatLayer()) {
      return;
    }
    const toolbox = document.getElementById("navigator-toolbox");
    if (!toolbox) {
      return;
    }
    const f = document.createElementNS(HTML, "div");
    f.id = "ooz-float";
    for (let i = 0; i < 7; i++) {
      const b = document.createElementNS(HTML, "div");
      b.className = "ooz-bub";
      const size = [5, 7, 9, 12][Math.floor(Math.random() * 4)];
      b.setAttribute("style", `left:${R(6, 88).toFixed(0)}%;top:${R(35, 96).toFixed(0)}%;width:${size}px;height:${size}px;` +
        `--rise:${(-R(90, 170)).toFixed(0)}px;--sway:${R(3, 7).toFixed(1)}px;animation-duration:${R(9, 16).toFixed(1)}s;animation-delay:${(-R(0, 14)).toFixed(1)}s`);
      f.appendChild(b);
    }
    // five skulls, tiny to large; the deeper ones are smaller, softer, greener
    const skulls = [["deep", 10], ["deep", 15], ["mid", 22], ["mid", 32], ["front", 46]];
    const slots = [8, 26, 44, 62, 80].sort(() => Math.random() - 0.5);
    skulls.forEach(([depth, size], i) => {
      const w = document.createElementNS(HTML, "div");
      w.className = "ooz-skw";
      w.setAttribute("style", `left:calc(${slots[i] + R(-5, 5)}% - ${size / 2}px);top:${R(22, 78).toFixed(0)}%;width:${size}px;height:${size}px;${depth === "deep" ? "opacity:.7;" : ""}`);
      const img = document.createElementNS(HTML, "img");
      img.className = "ooz-sk";
      img.src = VAT[depth];
      img.setAttribute("style", `--rot:${R(4, 9).toFixed(1)}deg;animation-duration:${R(5.5, 8.5).toFixed(1)}s;animation-delay:${(-R(0, 6)).toFixed(1)}s`);
      w.appendChild(img);
      f.appendChild(w);
    });
    toolbox.appendChild(f);
    log("vat ready");
  }

  function popBubble() {
    const f = floatLayer();
    const bubbles = f ? [...f.querySelectorAll(".ooz-bub")].filter((b) => b.style.visibility !== "hidden") : [];
    if (!bubbles.length) {
      return;
    }
    const b = bubbles[Math.floor(Math.random() * bubbles.length)];
    const r = b.getBoundingClientRect(), fr = f.getBoundingClientRect();
    if (r.top < fr.top) {
      return;
    }
    const p = document.createElementNS(HTML, "div");
    p.className = "ooz-pop";
    p.style.left = `${r.left + r.width / 2 - fr.left}px`;
    p.style.top = `${r.top + r.height / 2 - fr.top}px`;
    p.appendChild(document.createElementNS(HTML, "i"));
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + Math.random();
      const d = document.createElementNS(HTML, "b");
      d.style.setProperty("--dx", `${(Math.cos(a) * 11).toFixed(1)}px`);
      d.style.setProperty("--dy", `${(Math.sin(a) * 11).toFixed(1)}px`);
      p.appendChild(d);
    }
    f.appendChild(p);
    setTimeout(() => p.remove(), 700);
    b.style.visibility = "hidden";
    setTimeout(() => (b.style.visibility = ""), 2500);
  }

  function turnSkull() {
    const f = floatLayer();
    const ws = f ? [...f.querySelectorAll(".ooz-skw:not(.ooz-flip)")] : [];
    if (!ws.length) {
      return;
    }
    const w = ws[Math.floor(Math.random() * ws.length)];
    w.classList.add("ooz-flip");
    w.addEventListener("animationend", () => w.classList.remove("ooz-flip"), { once: true });
  }

  function pipeDrip() {
    const tiles = [...document.querySelectorAll(".tabbrowser-tab[zen-essential]")].filter((t) => t.getBoundingClientRect().width > 0);
    if (!tiles.length) {
      return;
    }
    ensureLayer();
    const t = tiles[Math.floor(Math.random() * tiles.length)];
    const idx = [...t.parentElement.children].indexOf(t);
    const tip = TIPS[PIPE_ORDER[((idx % 8) + 8) % 8]] || [40, 82, 2.8];
    const r = t.getBoundingClientRect();
    const k = 53 / 80;                                   // pipe art is drawn at 80 wide, shown at 53
    const d = document.createElementNS(HTML, "div");
    d.className = "ooz-pdrop";
    d.style.left = `${r.left + r.width / 2 - 26.5 + tip[0] * k}px`;
    d.style.top = `${r.top + r.height / 2 - 26 + tip[1] * k - 2}px`;
    layer.appendChild(d);
    setTimeout(() => d.remove(), 1800);
  }

  function every(fn, lo, hi) {
    const next = () => setTimeout(() => {
      try {
        if (focused() && !reducedMotion() && !pref("mod.oozamp.no_events", false) &&
            !document.documentElement.hasAttribute("zen-little-window")) {   // Little Zen has no sidebar to animate
          fn();
        }
      } catch (e) {
        log("event failed", e);
      }
      next();
    }, R(lo, hi) * 1000);
    next();
  }

  function startVat() {
    buildFloat();
    setTimeout(buildFloat, 2000);       // Zen may build the sidebar a little later
    every(popBubble, 20, 40);
    every(turnSkull, 25, 45);
    every(pipeDrip, 15, 35);
  }
  if (document.readyState === "complete") {
    startVat();
  } else {
    window.addEventListener("load", startVat, { once: true });
  }
  window.addEventListener("unload", () => layer?.remove(), { once: true });
  window.addEventListener("unload", () => floatLayer()?.remove(), { once: true });
})();
