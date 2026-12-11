// Header behaviour on top of native <details>: the menus work without JS; this adds Esc, outside click,
// one-open-at-a-time, close after choosing an anchor, and the scroll-spy for the active index tab.
const pops = Array.from(document.querySelectorAll<HTMLDetailsElement>("details[data-pop]"));

function closeAll(except?: HTMLDetailsElement) {
  for (const d of pops) if (d !== except) d.open = false;
}

for (const d of pops) {
  d.addEventListener("toggle", () => { if (d.open) closeAll(d); });
  d.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", () => { d.open = false; }));
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = pops.find((d) => d.open);
  if (open) {
    open.open = false;
    open.querySelector<HTMLElement>("summary")?.focus();
  }
});

document.addEventListener("click", (e) => {
  const t = e.target as Node;
  for (const d of pops) if (d.open && !d.contains(t)) d.open = false;
});

// scroll-spy: mark the nav item of the section that crosses the upper third of the screen
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-spy]"));
const ids = Array.from(new Set(links.map((a) => a.dataset.spy!)));
const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);

function setActive(id: string | null) {
  for (const a of links) {
    const on = a.dataset.spy === id;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}

if ("IntersectionObserver" in window && sections.length) {
  const visible = new Map<string, boolean>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) visible.set(e.target.id, e.isIntersecting);
    const current = ids.find((id) => visible.get(id)) ?? null;
    setActive(current);
  }, { rootMargin: "-35% 0px -60% 0px", threshold: 0 });
  sections.forEach((s) => io.observe(s));
}
