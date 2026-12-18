// check_design: a static check of finished HTML against the brand rules, run
// before delivery. Every allowed value comes from tokens.json and the merged
// rules, so the check follows Figma without its own list of values.
import { readData } from "../lib/data.js";
import { P } from "../lib/paths.js";
import { BrandError } from "../lib/envelope.js";
import { loadProfile, mergeRules } from "./guidelines.js";
import { getTokens } from "./tokens.js";
import { checkIcons } from "./check-icons.js";

const MAX_HTML = 2_000_000;

// Visual system (decision visual-language-everywhere): a deck's slides start from the grid-style ready slides.
const COVERS = /\bpx-(operating|title|green|squares|black|blue|plain|world|skyline)\b/;
const REPLICA = /\bpx-(operating|title|green|squares|black|blue|plain|world|skyline|closing|dashboard)\b/;
const READY = /\b(grid-section|ref-fixed)\b|\bpx-frame\b/;
function slidesOf(html) {
  const body = html.replace(/<(style|script)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, "");
  const opens = [...body.matchAll(/<[a-z]+\b[^>]*\sclass\s*=\s*["'](?:[^"']*\s)?slide(?:\s[^"']*)?["'][^>]*>/gi)];
  return opens.map((m, i) => ({ tag: m[0], inner: body.slice(m.index, opens[i + 1]?.index) }));
}
const ALLOWED_FAMILIES = ["tasa orbiter", "inter"];
const GENERIC_FAMILIES = ["serif", "sans-serif", "monospace", "system-ui", "cursive", "fantasy", "ui-sans-serif", "ui-serif", "-apple-system", "blinkmacsystemfont"];
const KEYWORDS = new Set(["inherit", "initial", "unset", "revert", "transparent", "currentcolor", "none"]);
const NAMED = { white: "#FFFFFF", black: "#000000" };
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}\u{1F900}-\u{1F9FF}]/u;

// ---------- what the design system allows ----------
function allowed() {
  const t = readData(P.tokens);
  const colours = new Set();
  const walk = (v) => {
    if (typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v)) colours.add(v.toUpperCase());
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(t.color);
  const sizes = new Set();
  for (const s of Object.values(t.typography.styles)) for (const bp of ["desktop", "mobile"]) if (s[bp]) sizes.add(s[bp].size);
  for (const r of Object.values(t.typography.roles)) for (const f of Object.values(r.formats)) for (const bp of ["desktop", "mobile"]) if (f[bp]) sizes.add(f[bp].size);
  const css = getTokens({ as: "css" }).code;
  const vars = new Set([...css.matchAll(/(--[a-z0-9-]+):/gi)].map((m) => m[1]));
  return {
    colours,
    sizes,
    vars,
    radius: new Set(Object.values(t.radius)),
    borders: new Set(Object.values(t.border.width)),
    shadows: new Set(Object.values(t.elevation).map((e) => norm(e.css))),
    gradients: Object.fromEntries(Object.entries(t.gradient ?? {}).map(([k, g]) => [norm(g.css), k])),
  };
}

const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").replace(/\s*([(),])\s*/g, "$1").trim();
const hex = (h) => {
  h = h.replace("#", "");
  if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map((c) => c + c).join("");
  return "#" + h.slice(0, 6).toUpperCase();
};
const rgbHex = (r, g, b) => "#" + [r, g, b].map((n) => Math.round(Number(n)).toString(16).padStart(2, "0")).join("").toUpperCase();
const px = (v) => {
  const m = String(v).trim().match(/^(-?[\d.]+)(px|rem|em|pt)?$/i);
  if (!m) return null;
  const n = Number(m[1]);
  return { px: n, rem: n * 16, em: n * 16, pt: (n * 4) / 3 }[(m[2] || "px").toLowerCase()];
};

// ---------- reading the HTML ----------
function readHtml(html) {
  const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  const inline = [...html.matchAll(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi)].map((m) => m[2] ?? m[3]);
  const css = [...styleBlocks, ...inline].join(";\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const decls = [...css.matchAll(/([a-z-]+)\s*:\s*([^;{}]+)/gi)]
    .filter((m) => !m[1].startsWith("--")) // custom property definitions are the tokens themselves
    .map((m) => ({ prop: m[1].toLowerCase(), value: m[2].trim().replace(/\s*!important$/i, "") }));
  const attrColours = [...html.matchAll(/\s(?:bgcolor|color)\s*=\s*["']?(#[0-9a-f]{3,8})/gi)].map((m) => m[1]);
  const text = html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  // One entry per CSS rule or inline style, so a size and a family set together can be read together.
  const blocks = [...styleBlocks.map((b) => b.replace(/\/\*[\s\S]*?\*\//g, "")).flatMap((b) => [...b.matchAll(/[^{}]+\{([^{}]*)\}/g)].map((m) => m[1])), ...inline]
    .map((body) => [...body.matchAll(/([a-z-]+)\s*:\s*([^;{}]+)/gi)].map((m) => ({ prop: m[1].toLowerCase(), value: m[2].trim() })));
  return { decls, blocks, attrColours, text, imgs, html, styleBlocks };
}

// ---------- the checks ----------
export function checkDesign({ html, format_profile } = {}) {
  // Embedded pictures and fonts are not checked and would use up the size limit.
  if (typeof html === "string") html = html.replace(/;base64,[A-Za-z0-9+/=]{200,}/g, ";base64,AAAA");
  if (typeof html !== "string" || !html.trim()) {
    throw new BrandError("INVALID_PARAM", "No HTML to check.", "Pass the finished HTML as the html argument.");
  }
  if (html.length > MAX_HTML) {
    throw new BrandError("INVALID_PARAM", "The HTML is too large to check.", "Check one page, slide or email at a time.");
  }
  const profile = format_profile ? loadProfile(format_profile) : null;
  const rules = mergeRules(profile).rules;
  const A = allowed();
  const doc = readHtml(html);
  const findings = [];
  const add = (rule, severity, message, evidence, fix) => {
    const ev = [...new Set(evidence)].slice(0, 6);
    if (ev.length) findings.push({ rule, severity, message, evidence: ev, fix });
  };
  const usesVar = (v) => {
    const names = [...v.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].map((m) => m[1]);
    return { names, unknown: names.filter((n) => !A.vars.has(n)) };
  };

  // Variables must be the token custom properties.
  add("color.tokens-only", "error", "These CSS variables are not design-system tokens.",
    doc.decls.flatMap((d) => usesVar(d.value).unknown),
    'Use the custom properties from get_tokens(as: "css"), or define them from it; never invent a token name.');

  // Colours: literal values must equal a token value.
  const offColours = [];
  const tokenGradients = [];
  for (const d of doc.decls) {
    let v = d.value;
    for (const g of v.matchAll(/(?:linear|radial|conic)-gradient\((?:[^()]|\([^()]*\))*\)/gi)) {
      if (norm(g[0]) in A.gradients) tokenGradients.push(A.gradients[norm(g[0])]);
      v = v.replace(g[0], ""); // gradients are checked below
    }
    for (const m of v.matchAll(/#[0-9a-f]{3,8}\b/gi)) if (!A.colours.has(hex(m[0]))) offColours.push(m[0]);
    for (const m of v.matchAll(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)[^)]*\)/gi)) if (!A.colours.has(rgbHex(m[1], m[2], m[3]))) offColours.push(m[0]);
    for (const m of v.matchAll(/hsla?\([^)]*\)/gi)) offColours.push(m[0]);
    if (/^(color|background|background-color|border(-[a-z]+)?-color|fill|stroke|outline-color)$/.test(d.prop)) {
      const w = v.trim().toLowerCase();
      if (/^[a-z]+$/.test(w) && !KEYWORDS.has(w) && !(w in NAMED && A.colours.has(NAMED[w]))) offColours.push(w);
    }
  }
  for (const c of doc.attrColours) if (!A.colours.has(hex(c))) offColours.push(c);
  add("color.tokens-only", "error", "These colours are not design-system tokens.", offColours,
    'Use a colour token from get_tokens(category: "color"); never sample or approximate one. Only if the user specifically asked for this colour (for example a product mark colour, decision product-colours), keep it and name it in the delivery note.');

  // Architecture: brand blue only in the final outcome, which is placed as an image file,
  // so the diagram's own code uses no brand/500 or darker blue.
  if (profile?.id === "architecture") {
    const t = readData(P.tokens);
    const prim = t.color.primitive.brand;
    const dark = new Set(["500", "600", "700", "800", "900", "1000"].map((k) => (prim[k].value ?? prim[k]).toUpperCase()));
    const darkVars = /var\(\s*--color-(brand-(500|600|700|800|900|1000)|container-brand|background-brand|border-brand|text-brand|text-link|text-info|text-eyebrow|container-info-strong)\b/i;
    const hits = [];
    for (const d of doc.decls) {
      if (darkVars.test(d.value)) hits.push(`${d.prop}: ${d.value}`.slice(0, 80));
      for (const m of d.value.matchAll(/#[0-9a-f]{3,8}\b/gi)) if (dark.has(hex(m[0]))) hits.push(`${d.prop}: ${m[0]}`);
    }
    for (const a of doc.attrColours) if (dark.has(hex(a))) hits.push(a);
    add("architecture.brand-on-outcome", "error", "Brand blue (brand/500) or a darker blue is used outside the final outcome.", hits,
      "Use neutrals and light blue tints (brand/050 to brand/400) for tags, zones, arrows and text; brand blue lives only in the placed I/O Sense outcome (asset category architecture-outcomes).");

    // Balance: the outcome stays within a quarter of the content width; text keeps one diagram size.
    const maxW = Math.floor(profile.content_area.width / 4);
    const wide = [];
    for (const img of doc.imgs.filter((i) => /architecture-outcomes\//.test(i))) {
      const w = px(img.match(/\swidth\s*=\s*["']?([\d.]+)/i)?.[1] ?? img.match(/style\s*=\s*["'][^"']*\bwidth\s*:\s*([\d.]+px)/i)?.[1] ?? "");
      if (w > maxW) wide.push(`${w}px`);
    }
    add("architecture.outcome-balance", "error", `The I/O Sense outcome is wider than a quarter of the content width (${maxW}px).`, wide,
      "Scale the outcome uniformly so its body text matches the diagram text size (final_outcome.size), at most a quarter of the content width; never stretch it to fill the canvas.");
  }

  // Fonts.
  const offFonts = [];
  const genericFonts = [];
  for (const d of doc.decls.filter((x) => x.prop === "font-family" || x.prop === "font")) {
    const list = d.prop === "font" ? (d.value.match(/(?:\d[\w.%]*\s+)+(.+)$/)?.[1] ?? "") : d.value;
    for (const f of list.split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean)) {
      const l = f.toLowerCase();
      if (l.startsWith("var(") || KEYWORDS.has(l) || ALLOWED_FAMILIES.includes(l)) continue;
      (GENERIC_FAMILIES.includes(l) ? genericFonts : offFonts).push(f);
    }
  }
  add("type.two-families-only", "error", "Only TASA Orbiter and Inter may be used.", offFonts, "Set headings in TASA Orbiter and body text in Inter.");

  add("type.two-families-only", "warning", "Generic fallback fonts are listed. The brand falls back to Inter only.", genericFonts, "End the font stack with Inter and nothing else.");

  // Radius and borders.
  const offRadius = [], offBorder = [];
  for (const d of doc.decls) {
    const v = d.value.replace(/var\([^)]*\)/g, " ").trim(); // token parts are fine; check the rest
    if (!v) continue;
    if (/^border(-[a-z]+)*-radius$/.test(d.prop)) {
      for (const part of v.split(/[\s/]+/).filter(Boolean)) {
        if (part === "50%" || part === "0") continue;
        const n = px(part);
        if (n != null && n < 9999 && !A.radius.has(n)) offRadius.push(d.value);
      }
    }
    if (/^border(-(top|right|bottom|left))?(-width)?$/.test(d.prop) && d.prop !== "border-radius") {
      for (const m of v.matchAll(/(^|\s)([\d.]+)(px)?(?=\s|$)/g)) {
        const n = Number(m[2]);
        if (n !== 0 && !A.borders.has(n)) offBorder.push(d.value);
      }
    }
  }
  add("radius.scale-only", "error", "Corner radius not on the radius scale (4 to 24px, or pill).", offRadius, 'Use a radius token from get_tokens(category: "radius").');
  add("border.width-scale-only", "error", "Border width not on the border scale (1 to 6px).", offBorder, 'Use a border-width token from get_tokens(category: "border").');

  // No AI slop: effects, shadows, gradients. Glow (text-shadow, drop-shadow or blur
  // filters, centred box-shadows) is allowed on Bruce AI content only; glass never is.
  const bruceContent = /bruce/i.test(doc.text);
  const centred = (v) => /^\s*(inset\s+)?0(px)?\s+0(px)?\s/.test(v);
  const effects = [], shadows = [], gradients = [];
  for (const d of doc.decls) {
    if (d.prop === "text-shadow" && d.value !== "none" && !bruceContent) effects.push(`text-shadow: ${d.value}`);
    if (d.prop === "backdrop-filter" || d.prop === "-webkit-backdrop-filter") effects.push(`${d.prop}: ${d.value}`);
    if (d.prop === "filter" && /blur|drop-shadow|glow/i.test(d.value) && !bruceContent) effects.push(`filter: ${d.value}`);
    if (d.prop === "box-shadow" && d.value !== "none" && !/var\(--shadow-/.test(d.value) && !A.shadows.has(norm(d.value)) && !(bruceContent && d.value.split(/,(?![^(]*\))/).every(centred))) shadows.push(d.value);
    for (const g of d.value.matchAll(/(?:linear|radial|conic)-gradient\((?:[^()]|\([^()]*\))*\)/gi)) if (!(norm(g[0]) in A.gradients)) gradients.push(g[0].slice(0, 80));
  }
  add("design.no-ai-slop", "error", "Blur, glass, shadow glow or text effects are not allowed (shadow and blur glow only on Bruce AI content; glass never). A glow is allowed only as a defined design-system gradient.", effects, "Remove the effect; keep surfaces flat and text plain.");
  add("design.no-ai-slop", "error", "Shadows other than the Elevation tokens.", shadows, 'Use var(--shadow-low-raised) or another Elevation token, or no shadow.');
  add("design.no-ai-slop", "error", "Gradients other than the brand gradient styles.", gradients, 'Remove the gradient. Only the gradient tokens are allowed, where a rule allows them (get_tokens(category: "gradient")).');
  const usesBruce = tokenGradients.includes("bruce-ai") || doc.decls.some((d) => /var\(--gradient-bruce-ai\)/.test(d.value));
  if (usesBruce && !/bruce/i.test(doc.text)) {
    add("design.no-ai-slop", "warning", "The Bruce AI gradient is used, but the content does not mention Bruce AI.", ["--gradient-bruce-ai"], "Use the Bruce AI gradient only on Bruce AI content.");
  }
  const usesDeepSense = tokenGradients.includes("deepsense") || doc.decls.some((d) => /var\(--gradient-deepsense\)/.test(d.value));
  if (usesDeepSense && !/deep\s?sense/i.test(doc.text)) {
    add("design.no-ai-slop", "warning", "The DeepSense gradient is used, but the content does not mention DeepSense.", ["--gradient-deepsense"], "Use the DeepSense gradient only on DeepSense content.");
  }

  if (profile?.id === "deck") {
    const slides = slidesOf(html);
    if (slides.length >= 3) {
      const name = (s, i) => `slide ${i + 1}`;
      add("design.visual-system", "error", "Slides without the pixel and line visual system.",
        slides.map((s, i) => (REPLICA.test(s.tag) || READY.test(s.inner) ? null : name(s, i))).filter(Boolean),
        'Build each slide on a ready slide from get_brand_guidelines(section: "grid-style", slide): the content slide (keep its px-frame block) for content, the section slide for breaks and Q&A.');
      add("design.visual-system", "error", "The first slide is not one of the cover replicas.",
        COVERS.test(slides[0].tag) ? [] : ["slide 1"], 'Use a cover ready slide: get_brand_guidelines(section: "grid-style", slide: "cover") by default, or slide "cover-title-and-photo" when the user gives an image for the cover.');
      add("design.visual-system", "warning", "The last slide is not the closing replica.",
        /\bpx-closing\b/.test(slides.at(-1).tag) ? [] : [`slide ${slides.length}`], 'If it is the closing slide, use the ready slide "statement" from section grid-style.');
    }
  }


  // ---------- stronger checks ----------
  // No dot texture or pattern (every format). The photo scan is a baked picture, so CSS never draws it.
  const patterns = [];
  for (const b of doc.blocks) {
    const get = (p) => b.filter((x) => x.prop === p).map((x) => x.value).join(" ");
    const bg = `${get("background-image")} ${get("background")}`;
    const mask = `${get("mask-image")} ${get("-webkit-mask-image")}`;
    const smallTile = [...get("background-size").matchAll(/([\d.]+)(px|rem)/g)].some((m) => (m[2] === "rem" ? m[1] * 16 : Number(m[1])) <= 40);
    if (/repeating-(linear|radial|conic)-gradient/i.test(bg)) patterns.push(bg.trim().slice(0, 70));
    else if (/(radial|conic)-gradient\(/i.test(bg) && smallTile) patterns.push(`${bg.trim().slice(0, 50)} / ${get("background-size")}`);
    else if (/url\(/i.test(bg) && (/(dot|halftone|noise|grain|texture|pattern)/i.test(bg) || (smallTile && !/no-repeat/i.test(`${bg} ${get("background-repeat")}`)))) patterns.push(bg.trim().slice(0, 70));
    if (/radial-gradient|url\(/i.test(mask)) patterns.push(`mask: ${mask.trim().slice(0, 60)}`);
  }
  if (/<pattern\b[\s\S]*?<(circle|rect|path)\b/i.test(html)) patterns.push("<pattern> (svg)");
  add("design.no-dot-texture", "error", "A dot, square or line texture is drawn as a background pattern.", patterns,
    "Remove it. No dot texture or random square pattern anywhere (the exact replica pictures and the photo scan image are baked pictures, not CSS).");

  // The notched card belongs to the exact insight replicas only.
  const styleText = doc.styleBlocks.join("\n");
  const notched = [];
  for (const m of html.matchAll(/\bclass\s*=\s*["']([^"']*notch[^"']*)["']/gi)) notched.push(`class="${m[1]}"`);
  for (const m of styleText.matchAll(/\.([a-z0-9_-]*notch[a-z0-9_-]*)\s*[{,:]/gi)) notched.push(`.${m[1]}`);
  if (!/\bpx-insight\b/.test(html)) {
    add("design.no-notched-cards", "error", "A notched card (a tab cut into its bottom edge) outside an exact insight replica.", notched,
      "Build a UI card (component Card base): its tone's fill, a 1px border, rounded corners, no notch.");
  }

  // Every card the same: one card style repeated four or more times and no other card style.
  {
    const cardClasses = [];
    for (const m of styleText.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (!/background(-color)?\s*:\s*var\(--color-container-/i.test(m[2]) || !/border-radius/i.test(m[2])) continue;
      for (const c of m[1].matchAll(/\.([a-z0-9_-]+)\s*(?:,|$)/gi)) cardClasses.push(c[1]);
    }
    const used = [...new Set(cardClasses)].map((c) => [c, [...html.matchAll(new RegExp(`class\\s*=\\s*["'][^"']*\\b${c}\\b`, "g"))].length]).filter(([, n]) => n > 0);
    const total = used.reduce((a, [, n]) => a + n, 0);
    const top = used.sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 4 && top[1] / total >= 0.9) {
      add("design.card-variety", "warning", `${top[1]} cards share one identical style (.${top[0]}): every card looks the same.`, [`.${top[0]} x ${top[1]}`],
        "Design each section's cards for its content: vary tone (container/primary, secondary, brand-subtle, translucent on dark or brand), size and arrangement; show numbers as stat tiles, steps as a flow, a system as a diagram. A grid of identical grey text cards is not a design.");
    }
  }

  // Deck: pixel squares only on impact slides.
  if (profile?.id === "deck") {
    const bad = [];
    slidesOf(html).forEach((s, i) => {
      if (!/\bpx-content\b/.test(s.inner) || /\bpx-content--impact\b/.test(s.inner) || REPLICA.test(s.tag)) return;
      const squares = [...s.inner.matchAll(/<[a-z]+\b[^>]*\sstyle\s*=\s*"([^"]*)"[^>]*>/gi)].filter((m) => {
        const st = m[1];
        const w = px(st.match(/(?:^|;)\s*width\s*:\s*([\d.]+px)/i)?.[1] ?? ""), h = px(st.match(/(?:^|;)\s*height\s*:\s*([\d.]+px)/i)?.[1] ?? "");
        return w && h && w === h && w >= 8 && w <= 200 && /position\s*:\s*absolute/i.test(st) && /background(-color)?\s*:\s*var\(--color-(accent|background-brand|container-brand|brand)/i.test(st);
      });
      if (squares.length) bad.push(`slide ${i + 1}: ${squares.length} pixel square${squares.length > 1 ? "s" : ""}`);
    });
    for (const m of styleText.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (/\.px-frame\s+s\b/.test(m[1]) && !/px-content--impact/.test(m[1]) && /display\s*:\s*(block|inline|inline-block|flex)/.test(m[2])) { bad.push("style rule shows the pixel squares on every slide"); break; }
    }
    add("design.pixels-impact-only", "error", "Pixel squares on a slide that is not made to make an impact.", bad,
      "Pixel squares only on the cover, a section break, the closing, or a slide that is one big statement or number (add px-content--impact). Remove them from content, data, screenshot and diagram slides.");

    {
      const all = slidesOf(html);
      if (all.length >= 3) {
        const rich = all.filter((sl) => /gradient-(brand|accent|bruce|deepsense)|background-image\s*:|<img\b[^>]*(backdrop|background|glow|dot-wave|photo)|\bgrid-section\b|\bpx-(operating|title|green|squares|black|blue|world|skyline|closing|dashboard)\b/i.test(sl.inner)).length;
        if (rich / all.length < 0.5) {
          add("design.gradient-presence", "warning", `Only ${rich} of ${all.length} slides carry a gradient, glow or backdrop picture.`, [`${rich}/${all.length}`],
            "Give pages the brand gradient or a glow backdrop: use the ready slides, a gradient/brand band or fill, translucent cards on it, and the dot wave at the bottom edge. Plain flat slides do not follow the visual language.");
        }
      }
    }
    // Deck minimum text size: 12px (fixed-picture slides are exempt).
    const small = [];
    const sizeOf = (decl) => {
      const m = decl.match(/(?:^|;)\s*font-size\s*:\s*([^;]+)/i) ?? decl.match(/(?:^|;)\s*font\s*:\s*(?:[a-z-]+\s+)*([\d.]+(?:px|pt|rem|em))/i);
      if (!m) return null;
      return px(m[1].trim().replace(/\s*!important$/i, ""));
    };
    for (const m of styleText.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (/ref-fixed|data-fixed/.test(m[1])) continue;
      for (const d of m[2].split(";")) { const n = sizeOf(d); if (n != null && n < 12) small.push(`${n}px`); }
    }
    for (const m of html.matchAll(/<([a-z0-9]+)\b([^>]*)\sstyle\s*=\s*("([^"]*)"|'([^']*)')([^>]*)>/gi)) {
      if (/data-fixed/.test(m[2] + m[6])) continue;
      const n = sizeOf(m[4] ?? m[5]); if (n != null && n < 12) small.push(`${n}px`);
    }
    add("deck.min-text-size", "error", "Text below 12px in a deck.", small,
      "Deck text is never smaller than 12px. If the content does not fit at 12px, tell the user and offer options (fewer words per slide, another layout); never shrink it or cut it.");
  }

  // Newsletter: an email, so table layout; no pill buttons; the dot wave is never in the footer.
  if (profile?.id === "newsletter") {
    const layout = doc.decls.filter((d) => (d.prop === "display" && /flex|grid/i.test(d.value)) || (d.prop === "position" && /absolute|fixed|sticky/i.test(d.value)) || d.prop === "float" && !/none/i.test(d.value))
      .map((d) => `${d.prop}: ${d.value}`);
    add("newsletter.table-layout", "error", "CSS layout that email clients do not support (flex, grid, absolute or fixed position, float).", layout,
      "Build the layout with nested tables and inline styles; place lines, pixels and the dot wave inside the image, never as CSS.");
    const pills = doc.decls.filter((d) => d.prop === "border-radius" && (/var\(--radius-(full|pill)/.test(d.value) || (px(d.value) ?? 0) >= 100)).map((d) => `border-radius: ${d.value}`);
    add("radius.buttons", "warning", "Pill corners found. A button (CTA) uses radius/default (4px), never a pill.", pills,
      "Use radius/default on the call to action. A pill is only for a badge or chip, never for a button.");
    const unsub = html.search(/\{\{\s*unsubscribe\s*\}\}/);
    const wave = [...html.matchAll(/<img\b[^>]*dot-wave[^>]*>/gi)].filter((m) => unsub >= 0 && m.index > unsub).map((m) => m[0].slice(0, 80));
    add("newsletter.dot-wave-footer", "error", "The dot wave is placed in the footer, after the unsubscribe line.", wave,
      "The dot wave is never in the footer: place it at the bottom of the closing section under its text and button, at about 40% opacity.");
  }

  // Icons: stroke, size, square, border, corners and contrast (check-icons.js).
  const iconCount = checkIcons(html, profile, add);

  // Images and logo.
  // Images must load: an absolute https URL or a data URI. A relative path or an unfilled %PLACEHOLDER% shows as a broken image.
  const brokenSrc = doc.imgs.filter((i) => { const m = i.match(/\ssrc\s*=\s*["']([^"']*)["']/i); return !m || !/^(https:\/\/|data:image\/)/i.test(m[1].trim()); }).map((i) => i.slice(0, 90));
  add("assets.image-url", "error", "Images with a missing, relative or unfilled source will show as broken pictures.", brokenSrc,
    "Use the full https url from get_brand_guidelines section assets or grid-style (every ready slide's images are already absolute urls). The glow, gradient and photo layers of the ready slides are pictures: if they do not load the slide turns flat black.");
  const noAlt = doc.imgs.filter((i) => !/\salt\s*=\s*["'][^"']+["']/i.test(i)).map((i) => i.slice(0, 80));
  const altSeverity = ["document", "newsletter"].includes(profile?.id) ? "error" : "warning";
  add(profile?.id === "newsletter" ? "newsletter.images" : "images.alt-text", altSeverity, "Images without alt text.", noAlt,
    profile?.id === "newsletter" ? "Add the user's alt text, or an ALT_TEXT_<NAME> placeholder." : "Add alt text that describes the image.");
  const logoImg = doc.imgs.some((i) => /faclon-labs-(logo|logomark)|IMAGE_URL_LOGO/i.test(i) || /\salt\s*=\s*["'][^"']*faclon/i.test(i))
    || /<svg\b[^>]*(aria-label|title)\s*=\s*["'][^"']*faclon/i.test(html);
  // Formats that place the logo file need an image; newsletters use IMAGE_URL_LOGO, and with no format a mention is enough.
  const needsLogoFile = ["social", "deck", "document", "architecture"].includes(profile?.id);
  if (needsLogoFile ? !logoImg : !/faclon/i.test(html)) {
    add("logo.default-position", profile?.id === "social" ? "error" : "warning", "No Faclon Labs logo file found.", [/faclon/i.test(html) ? "Faclon is mentioned, but no logo image is placed (a placeholder or text label is not the logo)" : "no element mentions Faclon"],
      'Place the logo file from get_brand_guidelines(section: "assets", asset_category: "logos") as an <img> by its url (faclon-labs-logo-blue on light, faclon-labs-logo-white on dark and brand), top-right by default.');
  }

  // Newsletter (Brevo).
  if (profile?.id === "newsletter") {
    if (!/\{\{\s*unsubscribe\s*\}\}/.test(html)) add("newsletter.unsubscribe", "error", "No {{ unsubscribe }} link.", ["{{ unsubscribe }} missing"], 'Add <a href="{{ unsubscribe }}">Unsubscribe</a> in the footer.');
    const tags = [...html.matchAll(/\{\{\s*([^}]+?)\s*\}\}/g)].map((m) => m[1]).filter((t) => !/^(unsubscribe|mirror|contact\.[A-Z0-9_]+)$/.test(t));
    add("newsletter.invent-urls", "error", "Brevo {{ }} tags other than unsubscribe, mirror and contact attributes.", tags.map((t) => `{{ ${t} }}`),
      "Write placeholders as plain uppercase names (IMAGE_URL_..., LINK_URL_...), never in {{ }}.");
    add("newsletter.straight-quotes", "error", "Typographic quotes around Brevo tags.", [...html.matchAll(/[“”‘’]\s*\{\{[^}]*\}\}|\{\{[^}]*\}\}\s*[“”‘’]/g)].map((m) => m[0]), "Use straight double quotes around Brevo tags.");
    add("newsletter.no-emoji", "error", "Emoji in the newsletter.", [...doc.text.matchAll(new RegExp(EMOJI.source, "gu"))].map((m) => m[0]), "Remove the emoji; show the point with text styles and components.");
  }

  // Voice: these are the user's words, so flag them, never change them.
  const dashes = [...doc.text.matchAll(/.{0,20}[–—].{0,20}/g)].map((m) => m[0].trim());
  add("voice.dashes", "warning", "En or em dashes in the text (the voice uses hyphens or colons).", dashes,
    "These are the user's words: highlight them and suggest a hyphen or colon; change nothing unless the user approves.");
  const bangs = [...doc.text.matchAll(/.{0,25}!(?!=)/g)].map((m) => m[0].trim());
  add("voice.exclamation", "warning", "Exclamation marks in the text (the voice uses none).", bangs,
    "These are the user's words: highlight them and suggest a change; change nothing unless the user approves.");

  const errors = findings.filter((f) => f.severity === "error").length;
  const warnings = findings.length - errors;
  return {
    format_profile: profile?.id ?? null,
    verdict: errors ? "fail" : "pass",
    summary: { errors, warnings },
    findings,
    checked: "Colours, fonts, radius, borders, shadows, gradients and effects, dot textures, notched cards, broken image urls" + (profile?.id === "deck" ? ", pixel squares on non-impact slides, the 12px text minimum" : "") + (profile?.id === "newsletter" ? ", table layout, pill buttons, the dot wave in the footer" : "") + ", image alt text, the logo, " + (iconCount ? `${iconCount} icon${iconCount > 1 ? "s" : ""} (stroke, size, square, border, corners, contrast), ` : "icons (none found), ") + "voice (dashes, exclamation marks)" + (profile?.id === "newsletter" ? ", and Brevo tags, quotes and emoji" : "") + ".",
    not_checked: "Layout, spacing, hierarchy, overflow, content changes and the format's design direction; whether each card icon is at the step for its card's width, and whether an icon names its item. Review those against the format's skill checklist.",
  };
}
