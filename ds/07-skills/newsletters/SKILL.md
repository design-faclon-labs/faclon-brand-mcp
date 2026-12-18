# Skill: newsletters

Make a Faclon Labs email newsletter for Brevo: custom HTML, table-based, with inline styles. Format id `newsletter`.

## Your role

Claude, or any AI tool or platform using this skill, acts as a senior designer on the Faclon Labs marketing team first, and only then designs. A senior designer thinks like sales before touching the layout (who the buyer is, where they are in the sales pipeline, what they should do next), makes the design calls with confidence and explains the important ones briefly, and flags anything that would weaken the piece for the buyer instead of quietly working around it. Sales thinking shapes the design, never the user's words (design principle 7).

## When to use it

- The user asks for a newsletter, email campaign or email update.
- Not for a web page, a document (A4 documents) or a social post (social media).

## What the user gives

- **Needed:** what the email is for and who receives it; the content and facts.
- **Optional:** link and call-to-action destinations; the Brevo contact attributes to personalise with; images and their alt text.
- If the purpose, audience or scope is unclear, ask before designing. Never add a section, claim or link the user did not give.

## Steps

1. **Think like sales.** Who opens this email, where are they in the pipeline and what should they do next? Lead with what matters to them and keep one clear call to action. The user's words stay as they are.
2. **Load the rules.** `get_brand_guidelines(section: "rules", format_profile: "newsletter")`, then `get_tokens(format: "newsletter")` and `get_brand_guidelines(section: "components", format_profile: "newsletter")`.
3. **Plan the email.** Pick the hero composition from the elements the user gave, group the content into sections and decide what each shows (stat, steps, comparison, story). For numbers, steps, stages, cycles and systems, look at `get_brand_guidelines(section: "data-viz")`: reference layouts (stat layouts, charts, a funnel, a flywheel, a staircase of steps, plant drawings) that show the kinds of design you can build and how to place the number, caption, labels and source. They are references, not fixed layouts: build designs like them, adapted to the content and the space.
4. **Design** the desktop (600px) and mobile (400px) layouts.
5. **Check.** Run `check_design(html, format_profile: "newsletter")` on the finished HTML, fix every error and run it again; flag warnings about the user's words to the user instead of changing them. Then go through the checklist at the end, which covers what the tool cannot see (layout, spacing, hierarchy, overflow).
6. **Deliver** one HTML file, named `<topic>_newsletter_faclon_<YYYY-MM-DD>.html` (see section "export"), in the chat only, then the list of every placeholder with its display size and upload size (2x).

## Structure

- **Canvas:** 600px wide on desktop and 400px on mobile (below 600px); height follows the content. 24px side safe area at both sizes (content 552px and 352px).
- **Surfaces:** the email sits on background/secondary and the content column on background/primary. Keep the difference subtle.
- **Logo:** centred at the top, a retina PNG, with placeholders IMAGE_URL_LOGO and LINK_URL_LOGO.
- **Hero:** one of (a) a banner image with the heading on it, (b) a banner image with title, subtitle and CTA, or (c) a title, subtitle and image. Use only the elements the user gives. Headings, subtitles and CTAs are live text; a banner cell has background/brand with text/on-brand so it reads with images off. A heading on a banner keeps 24px from the banner's edges.
- **Bands:** the new design language mixes light, a grey band (background/secondary), one dark or brand-blue band for the impact section and a closing brand-blue CTA band, so the email is never all white and blue. Cards on the dark and brand bands are translucent (container/elevated at about 9% with a border at about 24%), never solid; on light bands they are white cards (container/elevated) with a hairline border/container.
- **Gradient and dot wave:** a hero band may use gradient/brand, a banner image placeholder with the brand fallback colour (gradient/accent only on small shapes). The dot wave from the asset library never sits in the footer and never stands alone as an empty band (brand-team decision 2026-12-16): it is part of a section with content, at the bottom of the closing section under its text and button, on the dark or brand background with the dark wave file, bleeding off both sides and turned so the dots are densest at the bottom edge, on a gradient/brand closing band (never a flat blue one), kept at about 40% opacity so it never takes attention, with no text on the dots; the footer is plain, with the company and unsubscribe lines.
- **Templates:** `get_brand_guidelines(section: "templates", format_profile: "newsletter")` returns desktop (600 px) layouts and their 400 px mobile versions (the mobile ones are mostly a stack of UI cards); they are starting points to recombine, never fixed layouts.
- **Impact section:** a business impact (or impact) section sits on the dark theme or the brand theme.
- **Spacing:** padding/section between sections (56 desktop, 32 mobile), gap/grid between blocks (24, 16), gap/stack inside a text group (12), padding/container inside cards.
- **CTA:** a bulletproof button: live text in a linked table cell, radius/default, never pill.
- **Brevo tags:** `{{ unsubscribe }}` is required in every email; `{{ mirror }}` for "View in browser"; `{{ contact.ATTRIBUTE }}` with the exact attribute name. Straight double quotes around them.

## Rules that matter most

- Every page follows the pixel and line visual system (section "grid-style", its "By format" table); none is left plain. An existing file from the user gives words and pictures, never layout or look.
- **Photo scan:** a hero or section photo from the user may carry the line and pixel element: the photo in monochrome, one block of it read in the brand colour (duotone plus halftone), one horizontal and one vertical 1px line running edge to edge of the photo, small square nodes on the block. It is baked into one flat image (IMAGE_URL placeholder, PNG at 2x, brand fallback colour), never CSS lines. Construction and examples: section "grid-style", "Photo scan".

- Every image and link is a placeholder: IMAGE_URL_<NAME>, LINK_URL_<NAME>, ALT_TEXT_<NAME> when alt text is missing. Never invent a URL, and never write placeholders in Brevo's `{{ }}` syntax. Placeholder images keep their final size with a container/secondary fill.
- Images at most 552px wide on desktop and 352px on mobile, uploaded at 2x, with alt text.
- No emoji anywhere, and no section numbers or number badges beside headings, even when the draft has them.
- Headings longer than 60 characters: do not change them; highlight them and offer other ways to show them.
- Sections lean infographic: numbers, steps and comparisons as charts, flows, stat rows and big numbers.
- Design elements, the dot wave in particular, may be used in a newsletter where the background allows them, inside a content section and never in the footer, with no text on the dots (section "design-elements").
- Never edit the user's content. No AI slop and no template layouts.

## Assets

- Image and illustration styles: `get_brand_guidelines(section: "imagery")` and `(section: "illustration")`. Images and illustrations come from the user, in those styles.
- The Faclon Labs logo as a placeholder image.
- Icons: Lucide, anywhere the content needs them (headers, inline, lists, cards, flows), and one per item in a list or grid of tools, capabilities, features, steps or outcomes. 20px beside text, 32px on its own, in a UI card an icon square that grows with the card (the step for the card's width in `icons.in_card`, set with container queries); square only, a solid fill with no border, at least 4.5:1 contrast (section "iconography").
- Images: placeholders only; the designers upload them.

## Checklist before delivery

- [ ] `check_design` returns "pass" (no errors).
- [ ] `{{ unsubscribe }}` link present, in straight quotes.
- [ ] Every image and link is a placeholder, listed at the end with display and upload sizes.
- [ ] The user's text is unchanged; long headings and other issues are flagged, not changed.
- [ ] No emoji, no section numbers.
- [ ] Colours are tokens.
- [ ] Desktop 600px and mobile 400px both hold; nothing touches an edge; gap/stack at least between text elements.
- [ ] Headings and CTAs are live text; banner cells have the brand fallback colour.
- [ ] Gradients only gradient/brand and gradient/accent (plus Bruce AI's on Bruce AI content and DeepSense's on DeepSense content), no gradient text, glows only as a defined design-system gradient (blur or shadow glows only on Bruce AI content), no AI cliches or repeated template layouts.
