# Pixel and line visual system

The Faclon look: a soft blue glow, a thin frame of lines, solid square pixels, notched cards and large framed screens. The brand team made it the visual system on 2026-12-14: every asset follows it, in every format, without being asked. Its section name stays "grid-style".

## How to use it

- Start every cover, closing, dashboard and insight page from its exact replica template (marked exact replica), and copy it exactly.
- Every other page carries the language too, never a plain page: the frame on every slide and page, notched cards wherever there are cards, and pixel squares only on a page made to make an impact. In a deck, start every content slide from the content ready slide and every section break or Q&A from the section ready slide.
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
| Notched card | A card with a small tab cut into its bottom edge |

Everything else in the design system still applies: tokens for every colour, the fonts, the logo files, the safe area and contrast. Never draw your own glow or gradient in code, never add a blur or a shadow, and never copy a colour out of a backdrop image.

## Ready slides

The slides in this section list their names and use. Get one slide's HTML with get_brand_guidelines(section: "grid-style", slide: "<name>"): cover, the other cover-* replicas, section, content, content-cards, product (dashboard) and statement (closing). Fetch each one you need and paste it; never rebuild it from memory. A deck of three slides or more opens on a cover replica and ends a presentation on the closing replica; check_design reports a deck that does not.

## Cover, dashboard, insight and closing: exact replicas

For a cover, a dashboard, an insight or a closing page, copy the matching template exactly (those marked exact replica): the same positions, sizes, lines, squares, colours and picture treatment. The references' field of tiny random squares is the one thing not copied. Change only the words and the picture. The rules below about restraint, lines, pixels, eyebrows, text sizes and the logo do not apply to these pages: what the reference shows is what you build. Add nothing from them to any other page.

### Ready slides

Every exact replica cover, the dashboard and the closing has a ready slide in this section (slides, each naming its template). For these pages always start from the ready slide: paste its HTML as it is and never rebuild it from the thumbnail or from memory.

- Change only the words in data-slot elements and the pictures marked data-slot="photo" or "screen". Keep every position, size, colour and line.
- Keep new words about as long as what is there, so nothing wraps differently. If they do not fit, say so and offer options; never shrink, cut or reword them.
- The pictures and the screen are the reference's samples. Use the user's own; if a sample is still in the piece, say so in the delivery note, and never present it as a customer's plant or live data.
- Placeholders such as "Your tag line", "www.your-link.com" and "00 % Your metric" are not facts. Fill them with the user's words; ask if the user gave none.

The ready slides use headline sizes above the deck maximum, as the references do, so check_design reports type.min-size on most of them: it is expected.

Some references put text over a pale part of a picture or glow, below 4.5:1: the footer on cover-operating-system, the supporting line on cover-green-glow, the headline on cover-plant-skyline and the dashboard title. They are kept as the references are. With the user's own words there, tell the user it may be hard to read and offer another cover.

## Every page, with restraint

Every page shows the language; none is left plain. Inside that, keep it quiet.

- Every slide and page carries the frame, in the margin, a full page too.
- Pixel squares only on a page made to make an impact: the cover, a section break, the closing, or a slide that is one big statement or number. An ordinary content, data, screenshot or diagram page has none. On the content ready slide they stay hidden unless it has px-content--impact.
- On an impact page, a large empty area may take large pixels: one solid square about 60px on a 1920px canvas, with up to four smaller, fainter ones near it.
- At most one group of pixel decoration per page, in one place.
- Never put pixels or lines behind text, numbers, charts, diagrams, logos or faces.
- No dot texture and no random square pattern anywhere, replicas included: no field of tiny dots or squares on a background or surface. Outside the exact replicas, no dot or dither effect on a photo or screenshot either. Some template thumbnails still show these; never copy them.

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

- Headings in TASA Orbiter, body text in Inter. No other fonts.
- Choose the size and line height that suit the layout. The fixed text styles and roles are a starting point, not a requirement, in this system.
- Weights stay 400, 500, 600 or 700. Text above 48px is TASA Orbiter.
- The format's minimum and maximum text size still apply, and text has at least 4.5:1 contrast with what is behind it, including over a backdrop.
- Highlights on dark: var(--color-accent). On brand blue: var(--color-accent-2). On light: brand/500.

## Eyebrows and tags

Avoid the small line or chip above a headline (eyebrow, tag, kicker) as much as possible: let the headline open the page. Leave it out even where a template shows one. Add it only when the user gives the text for it or asks for one, and then keep their words. The ready slides have none.

## Notched card

A card with a tab cut into its bottom edge, left or mirrored right. Use it for one featured item or a row of peers, with no shadow. It follows the UI card fill rule: on dark and brand it is filled at opacity (white at 9%, with a 1px white border at 18% on dark and 24% on brand, following the notch); on light it is solid. A row on a brand surface uses white text and white icon boxes, never solid navy or solid white cards. Keep the pale part of a glow below the card text. Do not put a notch on every box on a page.

Cards in one row are the same: same shape, same height, the tab on the same side, the same icon box colour, no stray border or shadow. Icon, label, number and body text share one left edge, and the row lines up with the headline.

## By format

| Format | What every page carries |
| --- | --- |
| Deck | Cover, closing and dashboard replicas; the section ready slide for section breaks and Q&A; the content ready slide's frame on every other slide, with notched cards; pixels only on the impact slides |
| Social post | The frame on every post and carousel slide, pixels on the cover and impact slides only, a backdrop or a flat brand or dark surface on covers, notched cards. Text roles keep the social sizes |
| Document (A4) | A backdrop band on the cover; on every page a frame in the margin; pixels on the cover only; notched cards. Keep print contrast |
| Newsletter | A backdrop with pixels as the header image, and pixel squares inside that image only. No CSS lines or absolute positioning in the email |
| Architecture | The frame in the canvas margin, outside the diagram, and no pixels. No backdrop, nothing behind or inside the diagram; diagram colours, shapes and the outcome file stay as the architecture rules say |

## Templates

The templates in this section are deck slides. Like every template they show layout only: never copy their text, numbers, names, logos, photos or screenshots. For other formats, carry over the elements above, not the slide layout. The ready slides above are the HTML to start from; fill only the data-slot elements and keep the rest.
