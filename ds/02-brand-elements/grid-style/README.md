# Pixel and line visual system

The Faclon look: a soft blue glow, a thin frame of lines, solid square pixels, UI cards and large framed screens. The brand team made it the visual system on 2026-12-14: every asset follows it, in every format, without being asked. Its section name stays "grid-style".

## How to use it

- Start every cover, closing, dashboard and insight page from its exact replica template (marked exact replica), and copy it exactly.
- Every other page carries the language too, never a plain page: the frame on every slide and page, UI cards (component Card base) wherever there are cards, and pixel squares only on a page made to make an impact. In a deck, start every content slide from the content ready slide and every section break or Q&A from the section ready slide.
- When the user gives an existing presentation or document, take its words and pictures only, never its layout or look.
- Where an older template, reference slide or example looks different, this system wins for the look; that template still shows the content layout.
- Content, facts and the user's words are never changed to fit the look.

## Redesigning an existing piece

When the user asks to redesign something, redesign it completely: take only their content (words, numbers, pictures) and build every page again from the references and the design system. Never restyle, recolour or decorate the old layouts. The content rule still applies: not a word changes.

## What it may add

The elements of the system:

| Element | What it is |
| --- | --- |
| Glow backdrop | One of the three backdrop images below, placed as an image behind the content |
| Frame | Thin lines that run from edge to edge or close on themselves, with small square nodes where they cross |
| Square pixels | Solid squares of one colour in an empty area |
| Notched card | A card with a small tab cut into its bottom edge. Exact insight replicas only |

Everything else in the design system still applies: tokens for every colour, the fonts, the logo files, the safe area and contrast. Never draw your own glow or gradient in code, never add a blur or a shadow, and never copy a colour out of a backdrop image.

## Ready slides

The slides in this section list their names and use. Get one slide's HTML with get_brand_guidelines(section: "grid-style", slide: "<name>"): cover, the other cover-* replicas, section, content, content-cards, product (dashboard) and statement (closing). Fetch each one you need and paste it; never rebuild it from memory. The default cover is `cover` (the dark glow replica, same as cover-operating-system); when the user supplies an image for the cover, use `cover-title-and-photo`. A deck of three slides or more opens on a cover replica and ends a presentation on the closing replica; check_design reports a deck that does not.

## Cover, dashboard, insight and closing: exact replicas

For a cover, a dashboard, an insight or a closing page, copy the matching template exactly (those marked exact replica): the same positions, sizes, lines, squares, colours and picture treatment. The references' field of tiny random squares is the one thing not copied. Change only the words and the picture. The rules below about restraint, lines, pixels, eyebrows, text sizes and the logo do not apply to these pages: what the reference shows is what you build. Add nothing from them to any other page.

### Ready slides

Every exact replica cover, the dashboard and the closing has a ready slide in this section (slides, each naming its template). For these pages always start from the ready slide: paste its HTML as it is and never rebuild it from the thumbnail or from memory.

- Change only the words in data-slot elements and the pictures marked data-slot="photo" or "screen". Keep every position, size, colour and line.
- Keep new words about as long as what is there, so nothing wraps differently. If they do not fit, say so and offer options; never shrink, cut or reword them.
- The pictures and the screen are the reference's samples. Use the user's own; if a sample is still in the piece, say so in the delivery note, and never present it as a customer's plant or live data.
- Placeholders such as "Your tag line", "www.your-link.com" and "00 % Your metric" are not facts. Fill them with the user's words; ask if the user gave none.

Some references put text over a pale part of a picture or glow, below 4.5:1: the footer on cover-operating-system, the supporting line on cover-green-glow, the headline on cover-plant-skyline and the dashboard title. They are kept as the references are. With the user's own words there, tell the user it may be hard to read and offer another cover.

## Every page, with restraint

Every page shows the language; none is left plain. Inside that, keep it quiet.

- Every slide and page carries the frame, in the margin, a full page too.
- Pixel squares only on a page made to make an impact: the cover, a section break, the closing, or a slide that is one big statement or number. An ordinary content, data, screenshot or diagram page has none. On the content ready slide they stay hidden unless it has px-content--impact.
- On an impact page, a large empty area may take large pixels: one solid square about 60px on a 1920px canvas, with up to four smaller, fainter ones near it.
- At most one group of pixel decoration per page, in one place.
- Never put pixels or lines behind text, numbers, charts, diagrams, logos or faces.
- No dot texture and no random square pattern anywhere, replicas included: no field of tiny dots or squares on a background or surface. Outside the exact replicas and the photo scan, no dot or dither effect on a photo or screenshot either. Some template thumbnails still show these; never copy them.

## Photo scan (line and pixel on a photo)

Added 2026-12-16 from the brand team's newsletter and story references (Figma Newsletters page, Section 6: the desktop newsletter hero and the 1080 x 1920 cement expo story). It is the line and pixel language drawn on a photo: the photo stays in black and white, one part of it is "read" in the brand colour, and thin lines with small square nodes mark that part. It is the one place a pixel texture may touch a photo.

Images: %GRIDSTYLE_URL%/images/photo-scan-newsletter.png (the hero crop) and %GRIDSTYLE_URL%/images/photo-scan-story.png (a story: green scan, lines closing the cells, one node at the crossing). Take the construction, never their photos or colours; build every colour from the tokens.

| Layer | What it is |
| --- | --- |
| Photo | The user's own photo, monochrome (a grey tone), in a frame with rounded corners where the layout uses cards |
| Scan block | A rectangle cut out of the same photo (about a fifth of the photo's width, taller than wide, away from faces), filled with one brand colour as a duotone (brand/500 on light and brand surfaces, accent on dark) plus a fine halftone of the same colour and a darker depth layer. One block per photo |
| Lines | One horizontal and one vertical 1px line, white at about 50% on the photo. Each runs from one edge of the photo to the opposite edge and sits on an edge of the block (the horizontal on its bottom edge, the vertical on its right edge), so they cross exactly at the block's corner. No short leader lines, no line that ends inside the photo |
| Nodes | Small solid squares (about 6px on a 600px newsletter, 8px elsewhere) in white, only on the block's corners (one of them is where the lines cross). No ring markers and no square floating on the photo |
| Export | The finished picture is one flat image (newsletter: PNG at 2x, 1080 x 600, a brand fallback colour behind it); it is never built from CSS lines or absolute positions in an email |

Rules: only on a photo the user gave (never the placeholder as a customer's plant); never over a face or text; at most one scan block and one pair of lines per photo; no other dot or dither effect on a photo. The scan may be used in a newsletter hero, a social post or story, a deck photo slide and an A4 cover.

## Lines

- No floating or unfinished lines. A line runs from one edge of the canvas to the other, or closes on itself. A single grey line on its own is not allowed, and neither is an outline that crosses a photo or a card and ends in a loose corner, or a small square hanging beside it.
- Always 1px and barely visible: white at 12% on dark, white at 18% on brand blue, neutral-light/200 (var(--color-border-secondary)) on light.
- Nodes are 8px squares at the crossings, in the line's colour.
- A frame sits in the margin, outside the content, and never crosses it (40px from each edge of a 1920 x 1080 slide).
- Lines that carry information (chart axes, timeline rails, connectors, dividers in a table) are content, not decoration, and keep their usual rules.

## Pixel colours

| Surface | Large pixels |
| --- | --- |
| Dark | accent (var(--color-accent)), or brand/500 |
| Brand blue | accent (var(--color-accent)) or white |
| Light | brand/500 (var(--color-background-brand)) |

One colour per group. Smaller squares are the same colour at a lower opacity.

## Backdrops

| File | Theme | Use for | Keep text |
| --- | --- | --- | --- |
| %GRIDSTYLE_URL%/images/background-dark-glow.jpg | dark | Cover, section break | In the top two thirds; the bottom right is pale, so text there is dark or not there |
| %GRIDSTYLE_URL%/images/background-blue-glow.jpg | brand | Statement, stats, bento | In the top half and right side; the bottom left is pale |
| %GRIDSTYLE_URL%/images/background-blue-bloom.jpg | dark | Product and screenshot pages | White text on the middle and lower part; anything in the pale top left sits on a solid fill |

## Photo

The ready slides of the exact replicas carry their own sample pictures (above). For other pages, %GRIDSTYLE_URL%/images/placeholder-photo.jpg is a placeholder photo of a factory line. It is a dummy: replace it with the user's own photo, and tell the user in the delivery note that the placeholder is still in the piece when they have not given one. Never present it as a Faclon site or a customer's plant. Put a photo in a frame with a 1px line, never under a glow.

## Text

- TASA Orbiter and Inter only. No other fonts.
- Choose the size and line height that suit the layout. The fixed text styles and roles are a starting point, not a requirement, in this system.
- Text has at least 4.5:1 contrast with what is behind it, including over a backdrop.
- Highlights on dark: var(--color-accent). On brand blue: var(--color-accent) (the only accent), for large text only: 24px and up. On light: brand/500.

## Eyebrows and tags

Avoid the small line or chip above a headline (eyebrow, tag, kicker) as much as possible: let the headline open the page. Leave it out even where a template shows one. Add it only when the user gives the text for it or asks for one, and then keep their words. The ready slides have none.

## Cards

Every card on a page that is not an exact replica is the UI card (component Card base): its tone's fill, a 1px border, rounded corners, no shadow and no notch; the content-cards ready slide is its HTML. One card in a row may take the Brand tone to stand out. On dark and brand surfaces the other cards are filled at opacity, never solid navy or solid white. Size cards to their content. Cards in one row share a shape, a height, an icon box colour and one left edge, and the row lines up with the headline.

The notched card (a tab cut into its bottom edge) belongs to the exact insight replicas only.

## By format

| Format | What every page carries |
| --- | --- |
| Deck | Cover, closing and dashboard replicas; the section ready slide for section breaks and Q&A; the content ready slide's frame on every other slide, with UI cards; pixels only on the impact slides |
| Social post | The frame on every post and carousel slide, pixels on the cover and impact slides only, a backdrop or a flat brand or dark surface on covers, UI cards. Text roles keep the social sizes |
| Document (A4) | A backdrop band on the cover; on every page a frame in the margin; pixels on the cover only; UI cards. Keep print contrast |
| Newsletter | A backdrop with pixels as the header image, or a photo with the photo scan as the hero image (one flat image); pixel squares inside that image only. No CSS lines or absolute positioning in the email |
| Architecture | The frame in the canvas margin, outside the diagram, and no pixels. No backdrop, nothing behind or inside the diagram; diagram colours, shapes and the outcome file stay as the architecture rules say |

## Templates

The templates in this section are deck slides. Like every template they show layout only: never copy their text, numbers, names, logos, photos or screenshots. For other formats, carry over the elements above, not the slide layout. Where a template that is not an exact replica shows notched cards, build UI cards. The ready slides above are the HTML to start from; fill only the data-slot elements and keep the rest.
