import { readData, dataExists, listDirs } from "../lib/data.js";
import { P } from "../lib/paths.js";
import { BrandError } from "../lib/envelope.js";
import { ASSET_BASE_URL } from "./assets.js";

// Generation layer: per-outcome templates (layout references from the Figma Template
// frames), in ds/04-templates/<outcome>/templates.json; thumbnails served at /templates/<outcome>/<file>.
const file = (dir) => `${P.templates}/${dir}/templates.json`;

function all() {
  const out = {};
  for (const dir of listDirs(P.templates)) if (dataExists(file(dir))) { const t = readData(file(dir)); out[t.format_profile] = { dir, data: t }; }
  return out;
}

const withUrls = (dir, data) => ({
  ...data,
  sections: data.sections.map((s) => ({ ...s, templates: s.templates.map((t) => ({ ...t, thumbnail_url: `${ASSET_BASE_URL}/templates/${dir}/${t.thumbnail}` })) })),
});

// Deck reference slides that ship as ready HTML (ds/04-templates/decks/reference/): the snippet
// with its backdrop and logo URLs filled in, so the slide is placed as designed, not redrawn.
export function withReferenceHtml(refs) {
  const slides = Object.fromEntries(Object.entries(refs.slides).map(([key, s]) => {
    if (!s.html) return [key, s];
    const html = readData(`${P.templates}/decks/${s.html}`, { json: false })
      .replaceAll("%TEMPLATES_URL%", `${ASSET_BASE_URL}/templates`)
      .replaceAll("%ASSETS_URL%", `${ASSET_BASE_URL}/assets`);
    return [key, { ...s, html, html_url: `${ASSET_BASE_URL}/templates/decks/${s.html}` }];
  }));
  return { ...refs, slides };
}

export function getTemplates({ format_profile } = {}) {
  const byFormat = all();
  if (!format_profile) {
    return {
      about: "Templates per outcome: layout references from the Figma Template frames. Pass format_profile to get one outcome's templates with thumbnails and layout notes.",
      outcomes: Object.entries(byFormat).map(([id, { data }]) => ({ format_profile: id, outcome: data.outcome, count: data.sections.reduce((n, s) => n + s.templates.length, 0), sections: data.sections.map((s) => s.name) })),
      not_yet: "Images and unique A4 forms are out of scope for now; case studies are an A4 document variant.",
    };
  }
  const hit = byFormat[format_profile];
  if (!hit) {
    throw new BrandError("NO_TEMPLATES", `No templates for "${format_profile}" yet.`, `Templates exist for: ${Object.keys(byFormat).join(", ")}. For other outcomes, design from the format's rules and skill; do not borrow another outcome's templates.`);
  }
  return withUrls(hit.dir, hit.data);
}

// Pixel and line visual system (section grid-style): its own deck templates and ready slides, served with section
// "grid-style" only, so the normal templates and rules are untouched.
// The slides are listed by name; their HTML is large, so one is sent only when asked for by `slide`.
export function getGridStyle(slide) {
  const data = readData(`${P.gridStyle}/templates.json`);
  const base = `${ASSET_BASE_URL}/grid-style`;
  if (slide && !data.slides[slide]) {
    throw new BrandError("INVALID_PARAM", `No ready slide "${slide}".`, `Use one of: ${Object.keys(data.slides).join(", ")}.`);
  }
  const slides = Object.fromEntries(Object.entries(data.slides).map(([key, s]) => {
    if (key !== slide) return [key, { use: s.use, ...(s.template && { template: s.template }) }];
    const html = readData(`${P.gridStyle}/${s.html}`, { json: false })
      .replaceAll("%GRIDSTYLE_URL%", base)
      .replaceAll("%ASSETS_URL%", `${ASSET_BASE_URL}/assets`);
    return [key, { ...s, html }];
  }));
  if (slide) return { slide, ...slides[slide] };
  return { ...data, templates: data.templates.map((t) => ({ ...t, thumbnail_url: `${base}/${t.thumbnail}` })), slides };
}
