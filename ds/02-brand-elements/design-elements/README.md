# Design elements

Design elements that carry the brand in layouts, beyond shapes. They are on the Figma page Graphic elements, section Design elements. Each element is used only on the backgrounds listed for it.

| Element | Background | What it is |
|---|---|---|
| Dot-particle form | Dark and brand (background/inverse, background/brand) | A 3D form drawn in fine dots, fading into the background |
| Light streak | Brand only (background/brand) | A soft, blurred streak of light blue |
| Dot wave | Dark, light and brand | A wide wave of fine dots, blue fading to green |

## Rules

- Use the elements on any slide, post or page whose background allows them, not only covers and closing slides; they are what makes a piece read as Faclon Labs (decision design-elements-anywhere).
- Use an element only on the backgrounds listed above: the dot-particle form on dark or brand (as on the reference cover and closing slides), the light streak only on brand, the dot wave on dark, light or brand.
- The dot wave, as the brand team's three examples show (Figma Graphic elements page: Dark, Blue and White designs): it runs the full width of the layout, bleeding off both sides, in the lower half, below the main message and above the contact or footer line. On dark it fades into the background at the bottom. Text never sits on the dots; the message goes above the wave and the footer below it.
- The dot wave may be used in every format and asset, not only social: A4 documents, newsletters, decks, case studies and any other asset built from the design system (brand-team decision 2026-12-16, after the Reference 2 social slides). It sits at the bottom edge of the page or slide, bleeding off the sides, on a light, dark or brand background; the message goes above it and no text sits on the dots. In a newsletter only, it is never used in the footer and never stands alone as an empty band (brand-team decision 2026-12-16): it is part of a section with content, at the bottom of the closing section under its text and button, at about 40% opacity so it stays quiet. The brand team's references show it on light (a pale teal-blue wave, bottom right) and on dark (a blue-to-green wave behind the closing line and call to action).
- The no-AI-slop rule (other gradients, glows, decorative filler, dot meshes) does not apply to these elements. It still applies to everything else in the layout.
- Use the element files from the asset library (`get_brand_guidelines(section: "assets", asset_category: "design-elements")`) as they are; do not redraw, recolour or imitate them, and do not invent new elements.
- The photo scan (the line and pixel treatment drawn on a photo: a duotone block, edge-to-edge hairlines and square nodes) is a brand-team element from 2026-12-16; it is described in section "grid-style" ("Photo scan"), not as a file in the asset library.
- An element supports the content; text and data stay legible over or beside it.

## Gradients

Gradients are allowed only as the brand's gradient styles (get_tokens category "gradient", CSS `--gradient-*`), where a rule allows them:

- **gradient/brand** (`--gradient-brand`, navy brand/1000 to brand blue brand/500 and brand/600, at 124 degrees): backgrounds and cards, in any format. Use white text and the white logo on it.
- **gradient/accent** (`--gradient-accent`, green #007541 to lime #C1FF1C): small accent shapes and bars, in any format; never a whole background.
- **gradient/bruce-ai** (`--gradient-bruce-ai`, blue #2436FB to pink #F377F7, left to right): Bruce AI content only, for example the heading or a highlight on a Bruce AI post.
- **gradient/deepsense** (`--gradient-deepsense`, #1655F2 (brand/500) to #87BEFF to #DDEEFD, at 142 degrees): DeepSense content only. No glow with it.

The colours of the gradients are in the Global Colors collection as `gradient-accent/1` to `/5`, `gradient-bruce-ai/1` to `/4` and `gradient-deepsense/2` and `/3` (the first DeepSense stop is brand/500); each gradient's stops follow its style. The brand gradient uses brand/1000, brand/500 and brand/600 only, so it has no variables of its own. Glow is approved for Bruce AI content only, for example the glowing product visual on the Bruce AI carousel cover; never on other content. No other gradient is allowed, and no gradient goes on text, icons, charts or illustrations. Architecture diagrams use no gradient/brand or gradient/accent.
