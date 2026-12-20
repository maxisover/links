const SVG_ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.128 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .031-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
  twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`,
  default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
};

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

class LinkPage {
  constructor(config) {
    this.c = config;
  }

  init() {
    try {
      this.renderBackground();
      this.renderProfile();
      this.renderSections();
      this.renderSocial();
      document.getElementById("footer-text").textContent = this.c.footerText || "";
      this.parallax();
    } catch (err) {
      console.error(err);
    }
  }

  renderBackground() {
    const cfg = this.c.background || {};
    const img = document.getElementById("bg-image");
    const overlay = document.getElementById("bg-overlay");

    if (!cfg.image) {
      overlay.style.opacity = "0";
      return;
    }

    const base = cfg.image.replace(/\.(png|jpe?g|webp)$/i, "");
    const exts = ["png", "jpg", "jpeg", "webp"];
    let idx = 0;

    const tryLoad = () => {
      if (idx >= exts.length) {
        img.style.backgroundImage = "";
        overlay.style.opacity = "0";
        return;
      }
      const url = `${base}.${exts[idx++]}`;
      const probe = new Image();
      probe.onload = () => {
        img.style.backgroundImage = `url("${url}")`;
        overlay.style.opacity = String(cfg.overlay ?? 0.75);
      };
      probe.onerror = tryLoad;
      probe.src = url;
    };

    tryLoad();
  }

  renderProfile() {
    const p = this.c.profile;
    document.title = p.name;
    document.getElementById("name").textContent = p.name;
    document.getElementById("bio").textContent = p.bio;

    const loc = document.getElementById("location");
    if (p.location) {
      loc.textContent = p.location;
      loc.hidden = false;
    }

    const avatar = document.getElementById("avatar");
    if (!p.avatar) {
      avatar.src = this.avatarFallback(p.name);
      return;
    }

    const base = p.avatar.replace(/\.(png|jpe?g|webp)$/i, "");
    const exts = ["jpg", "jpeg", "png", "webp"];
    let idx = 0;

    const tryLoad = () => {
      if (idx >= exts.length) {
        avatar.src = this.avatarFallback(p.name);
        return;
      }
      const url = `${base}.${exts[idx++]}`;
      const probe = new Image();
      probe.onload = () => { avatar.src = url; };
      probe.onerror = tryLoad;
      probe.src = url;
    };

    tryLoad();
  }

  avatarFallback(name) {
    const initial = (name || "?").trim().charAt(0).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="#171717"/><text x="50%" y="55%" font-family="sans-serif" font-size="56" font-weight="bold" fill="#fafafa" text-anchor="middle" dominant-baseline="middle">${initial}</text></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  renderSections() {
    const root = document.getElementById("sections");
    root.replaceChildren();

    this.c.sections.forEach((s, i) => {
      const li = el("li", "item");
      li.style.animationDelay = `${0.1 + i * 0.08}s`;

      const head = el("button", "item-head");
      head.setAttribute("aria-expanded", "false");
      const chev = el("span", "chev");
      chev.setAttribute("aria-hidden", "true");
      head.append(el("span", "num", pad(i + 1)), el("span", "label", s.title), chev);

      const panel = el("div", "panel");
      const inner = el("div", "panel-inner");
      const body = el("div", "panel-body");
      this.renderBody(s, body);
      inner.appendChild(body);
      panel.appendChild(inner);

      li.append(head, panel);
      root.appendChild(li);

      head.addEventListener("click", () => this.toggleTop(li, head));
    });
  }

  renderBody(s, body) {
    if (s.type === "list") {
      const ul = el("ul", "entries");
      s.items.forEach((it) => ul.appendChild(this.entry(it)));
      body.appendChild(ul);
    } else if (s.type === "links") {
      const row = el("div", "cta-row");
      s.links.forEach((l) => {
        const a = el("a", l.primary ? "cta" : "cta cta-alt", l.label);
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        row.appendChild(a);
      });
      body.appendChild(row);
    } else {
      if (s.body) body.appendChild(el("p", null, s.body));
      if (s.url) body.appendChild(this.link(s.url, s.linkLabel));
    }
  }

  entry(it) {
    if (it.url) return this.linkEntry(it);

    const li = el("li", "entry");

    const head = el("button", "entry-head");
    head.setAttribute("aria-expanded", "false");
    const text = el("span", "entry-text");
    text.append(el("span", "entry-title", it.title), el("span", "entry-meta", it.meta || ""));
    const chev = el("span", "chev");
    chev.setAttribute("aria-hidden", "true");
    head.append(text, chev);

    const panel = el("div", "panel");
    const inner = el("div", "panel-inner");
    const body = el("div", "entry-body");
    if (it.body) body.appendChild(el("p", null, it.body));
    inner.appendChild(body);
    panel.appendChild(inner);

    li.append(head, panel);

    head.addEventListener("click", () => {
      const open = li.classList.toggle("open");
      head.setAttribute("aria-expanded", String(open));
    });

    return li;
  }

  linkEntry(it) {
    const li = el("li", "entry");

    const a = el("a", "entry-link");
    a.href = it.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", it.title);

    a.append(el("span", "entry-title", it.title));

    const arrow = el("span", "arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);

    li.appendChild(a);
    return li;
  }

  link(url, label) {
    const p = el("p", "more");
    const a = el("a", null, label || "Visit →");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    p.appendChild(a);
    return p;
  }

  toggleTop(li, head) {
    const willOpen = !li.classList.contains("open");
    document.querySelectorAll(".item.open").forEach((o) => {
      o.classList.remove("open");
      o.querySelector(".item-head").setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      li.classList.add("open");
      head.setAttribute("aria-expanded", "true");
    }
  }

  renderSocial() {
    const nav = document.getElementById("social");
    nav.replaceChildren();
    Object.entries(this.c.socialMedia).forEach(([platform, url]) => {
      if (!url) return;
      const a = el("a", "social-link");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", platform);
      a.innerHTML = SVG_ICONS[platform] || SVG_ICONS.default;
      nav.appendChild(a);
    });
  }

  parallax() {
    const cfg = this.c.background || {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!cfg.parallax || reduced || !fine) return;

    const layers = [...document.querySelectorAll(".layer[data-depth]")];
    const strength = cfg.strength ?? 1;
    let tx = 0, ty = 0, x = 0, y = 0, raf = null;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth) || 1;
        l.style.transform = `translate3d(${(-x * d * 40 * strength).toFixed(2)}px, ${(-y * d * 40 * strength).toFixed(2)}px, 0)`;
      });
      const moving = Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001;
      raf = moving ? requestAnimationFrame(tick) : null;
    };

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CONFIG === "undefined") {
    console.error("config.js yüklenemedi");
    return;
  }
  new LinkPage(CONFIG).init();
});