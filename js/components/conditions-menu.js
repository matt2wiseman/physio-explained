// "Conditions" drop-down in the header: the four categories, their groups, and "All conditions".
//
//   mountConditionsMenu(item, { store, router }) → { isOpen(), close({ focus }) }
//     item = the <li id="nav-conditions"> in index.html, which already holds the button and the empty panel.
//
// Disclosure pattern (button aria-expanded + aria-controls, plain links inside; not role="menu"): opens on click, Enter or
// Space only, never on hover. Closes on Esc (focus returns to the button), on a click or tab outside it, after following a
// link, and on every route change. Below 70em the same panel opens in place inside the mobile menu, as an accordion.
// Styles: css/components/header.css (.cm*).

import { h, icon, plural, CATEGORIES, CATEGORY_LABELS, CATEGORY_DESCRIPTIONS, CATEGORY_ICONS, CATEGORY_GROUPS, BODY_AREAS } from "../util/dom.js";

export function mountConditionsMenu(item, { store, router }) {
  const btn = item.querySelector("button");
  const panel = item.querySelector(".cm");
  const counts = {};       // category → <span> showing its page count
  const subs = [];         // [link, regions]
  const total = h("span", { class: "cm__count" });

  panel.replaceChildren(h("div", { class: "cm__inner" },
    h("ul", { class: "cm__cats", role: "list" }, CATEGORIES.map((c) => h("li", { class: "cm__cat", "data-cat": c },
      h("a", { class: "cm__main", href: `#library.${c}` },
        h("span", { class: "cm__icon" }, icon(CATEGORY_ICONS[c], { size: 22 })),
        h("span", { class: "cm__name" }, CATEGORY_LABELS[c]),
        (counts[c] = h("span", { class: "cm__count" }))),
      h("p", { class: "cm__desc" }, CATEGORY_DESCRIPTIONS[c]),
      h("ul", { class: "cm__subs", role: "list", "aria-label": `${CATEGORY_LABELS[c]} groups` }, CATEGORY_GROUPS[c].map(([loc, label]) => {
        const a = h("a", { class: "cm__sub", href: `#library.${c}.${loc}` }, label);
        subs.push([a, BODY_AREAS[loc] || [loc]]);
        return h("li", null, a);
      }))))),
    h("a", { class: "cm__all", href: "#library" }, icon("grid", { size: 18 }), h("span", null, "All conditions"), total)));

  store.meta().then((m) => {
    const cats = m?.categories || {}, regions = m?.regions || {};
    for (const c of CATEGORIES) {
      const n = cats[c] || 0;
      counts[c].textContent = n ? plural(n, "page") : "Coming soon";
      counts[c].classList.toggle("is-soon", !n);
    }
    for (const [a, regs] of subs) {
      if (regs.some((r) => regions[r])) continue;
      a.classList.add("is-soon");
      a.append(h("span", { class: "cm__soon" }, "soon"));
    }
    if (Number.isFinite(m?.injuries)) total.textContent = plural(m.injuries, "page");
  }).catch(() => { /* counts are a nicety; the links work without them */ });

  const isOpen = () => btn.getAttribute("aria-expanded") === "true";
  function set(open) {
    btn.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    if (open) markCurrent();
  }
  function close({ focus = false } = {}) {
    if (!isOpen()) return;
    set(false);
    if (focus) btn.focus();
  }
  function markCurrent() {
    const here = location.hash || "#home";
    for (const a of panel.querySelectorAll("a")) {
      if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
  }

  btn.addEventListener("click", () => set(!isOpen()));
  item.addEventListener("focusout", (e) => { if (e.relatedTarget && !item.contains(e.relatedTarget)) close(); });
  document.addEventListener("pointerdown", (e) => { if (!item.contains(e.target)) close(); });
  router.onChange(() => close());
  set(false);
  return { isOpen, close };
}
