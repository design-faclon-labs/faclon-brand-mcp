# Colour

Source: Figma "Design MCP", Colours page and variables.

- Colours are layered: **Global Colors** are raw primitives; **Semantic Colors** alias them and switch between Light and Dark modes. Design with semantic tokens.
- **Defaults:** canvas is background/primary with no border; the default container is container/primary with a 1px border/container edge; success and error containers have no border.
- **Text:** headings use text/heading (#181818 Light, #F5F5F5 Dark), body text uses text/body (#343434 Light, #D4D4D4 Dark), eyebrows text/eyebrow. Body text sits one step lighter than headings, so weight and size carry the hierarchy.
- **Accent** (#68DD68) has its own background, container, text and border tokens; text on accent uses text/on-accent (near black). It highlights on dark surfaces (text/accent).
- **Accent** (#68DD68) is the only accent colour, on dark and on brand blue alike. On brand blue it is text/accent-on-brand (3.36:1 on brand/500), so only for large text (24px and up). It stays within roughly 10-15% of a piece.

## Token usage notes

Short notes for four tokens whose name alone does not say where they go. They repeat the validator rules and the Figma variable descriptions; they add no rule.

- **text/on-strong:** Text on the strong status fills container/info-strong, container/success-strong and container/error-strong (white in both themes). Added for the Badge intents Information, Intense Positive and Intense Negative.
- **text/accent-on-brand:** Highlighted text (a key phrase) on background/brand or container/brand only, e.g. the last item of a proof strip on a page breaker, in the accent green (#68DD68, 3.36:1 on brand/500, large text only). Never on light or dark surfaces: there use text/link (light) or text/accent (dark). It counts toward the 10-15% accent budget.
- **container/selected:** The selected or active state of rows, tabs and nav items. Eyebrow text may sit on it.
- **border/container:** The default 1px edge of container/primary (Light: neutral-light/200), very low contrast by design; see the ratios in semantic.css. For a stronger border (inputs, table dividers) use border/primary.

## Opacity steps

Opacity in the system is a fixed list (Figma Global Styles, `global/opacity/*`). A colour is used at one of these percentages, or solid:

| Step | Percent |
|---|---|
| `global/opacity/9` | 9% |
| `global/opacity/12` | 12% |
| `global/opacity/18` | 18% |
| `global/opacity/24` | 24% |
| `global/opacity/32` | 32% |
| `global/opacity/48` | 48% |
| `global/opacity/56` | 56% |
| `global/opacity/64` | 64% |
| `global/opacity/72` | 72% |
| `global/opacity/80` | 80% |
| `global/opacity/88` | 88% |
| `global/opacity/100` | 100% |

The semantic names point at four of them: `opacity/subtle` (32%, faint washes), `opacity/overlay` (48%, scrim behind modals and image overlays), `opacity/muted` (72%, de-emphasised but still legible) and `opacity/full` (100%, the default).

In use: UI cards on a Dark theme are `container/elevated` at 9% with a `border/inverse` border at 18%; on a Brand theme the same `container/elevated` at 9% with a `border/inverse` border at 24%; a UI card is never filled with solid white on a dark or brand surface unless it is the highlighted card. Figma cannot bind a fill's opacity to a variable, so a fill's opacity matches a step by value. Any other percentage (for example 20%, 40% or 60%) is not defined.
