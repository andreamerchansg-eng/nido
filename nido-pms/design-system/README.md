# Nido design system

Nido follows the **structure** of the Atlassian Design System (ADS): the same token naming, the same roles and the same component patterns. It keeps **Nido's own look**: the Hero blue palette, Plus Jakarta Sans and Inter, rounded shapes and soft shadows. No Atlassian colors, fonts, logos or packages are used.

No libraries were added. The site is plain HTML, CSS and JavaScript, and Atlassian's components need React, so the system is written as CSS:

| File | What it holds |
|---|---|
| `tokens.css` | Every color, space, radius, font, shadow and motion value, as `--ds-*` tokens |
| `components.css` | Reusable pieces: button, lozenge, tabs, form fields, section message, flag, modal, progress, tooltip, card |
| `tokenize.py`, `tokenize_product.py` | One-off scripts that moved the old pages to tokens (kept as a record of the mapping) |

The build (`python3 product-ui/build.py`) copies both files to `landing/ds/` and inlines `tokens.css` into the app demo, the walkthrough and the hero page.

## How the tokens work

Names follow ADS: `--ds-<what>-<role>-<strength>-<state>`.

- **what:** `text`, `icon`, `border`, `background`, `surface`, `shadow`, `space`, `radius`, `font`
- **role:** `brand`, `neutral`, `selected`, `success`, `warning`, `danger`, `information`, `accent-blue`
- **strength:** `subtlest` → `subtle` → (none) → `bold` → `bolder`
- **state:** `hovered`, `pressed`

Use the role, never the raw color. Write `color: var(--ds-text-subtle)`, not `#5B6478`.

### Nido's palette in ADS roles

| Hero color | Token | Use |
|---|---|---|
| #0F172A | `--ds-text` | Main text |
| #5B6478 | `--ds-text-subtle` | Body copy, descriptions |
| #A0A8BA | `--ds-text-subtlest` | Hints, captions |
| #5B87F1 | `--ds-text-accent-blue`, `--ds-background-accent-blue-bolder`, `--ds-icon-brand` | Large highlights (24 px and up), icons, progress, dots |
| #4570E0 | `--ds-background-brand-bold` | Primary buttons (white text passes contrast: 4.5:1) |
| #3B64D0 | `--ds-text-brand`, `--ds-link` | Small blue text and links (5.4:1) |
| #EFF4FE | `--ds-background-brand-subtlest` | Soft blue panels, selected options |

Why three blues: white text on #5B87F1 is only 3.4:1, which fails for buttons. The two deeper blues keep the same hue and pass. #5B87F1 stays where it reads well: big text, icons and fills.

### Two scopes

- **Marketing pages** use the tokens as defined in `:root`.
- **Product screens** (anything inside `.nx` or `[data-ds-scope="product"]`) switch the brand role to the app's indigo (#5563E6) and use the app's neutrals. Same token names, so a component looks right in both places.

### Spacing, radius and type

- **Space:** the ADS 8 px scale. `--ds-space-100` = 8 px, `200` = 16, `300` = 24, `400` = 32, `600` = 48, `800` = 64, `1000` = 80. Smaller steps: `025` = 2, `050` = 4, `075` = 6, `150` = 12, `250` = 20.
- **Radius:** ADS role names with Nido's softer values: `xsmall` 4, `small` 8, `medium` 12, `large` 16, `xlarge` 20, `xxlarge` 32, `full` (pill).
- **Type:** `--ds-font-heading-xxlarge` … `xxsmall` in Plus Jakarta Sans; `--ds-font-body-large`, `body`, `body-small` in Inter; `--ds-font-metric-large` and `metric-medium` for big numbers.

### Nido extensions

Tokens with no ADS match start with `--nido-`: layout (`--nido-layout-gutter`, `--nido-layout-section`, `--nido-layout-max`), illustration lines and dots, the soft section gradient, the product window shadow, the check-in step blue and `--nido-text-emphasis` (a text shade the app uses for table values).

## Components and rules

| Component | Class | Rules taken from ADS |
|---|---|---|
| Button | `.btn` + `.pri` / `.out` / `.sub` / `.lnk`, `.sm` | One primary per area. Start with a verb, in sentence case. Disable with `aria-disabled`, not by hiding. |
| Lozenge (status) | `.lozenge` + `success` / `inprogress` / `moved` / `removed` / `default` | Not clickable. Sentence case, short. Green for done, blue for in progress, amber for needs attention, red for failed. |
| Tabs | `.ds-tabs`, `.ds-tab[aria-selected]` | Underline marks the selected tab. Arrow keys, Home and End move between tabs. |
| Form field | `.ds-field`, `.ds-label`, `.ds-input`, `.ds-helper`, `.ds-error` | Label above the field. Help text below. Errors say how to fix the problem. |
| Checkbox | `.ds-checkbox` or `role="checkbox"` | Space toggles. A "select all" box shows a mixed state when only some rows are selected. |
| Section message | `.ds-section-message` + `warning` / `success` / `danger` | Inline notice inside a page or card. |
| Flag | `.ds-flag` | Short confirmation after an action. Newest on top. Success flags close on their own. |
| Modal | `.ds-blanket`, `.ds-modal`, `-header`, `-body`, `-footer` | Title and close in the header. Actions on the right, primary last. Esc closes, focus is trapped inside and returns to the button that opened it. |
| Progress tracker | `.ds-progress` | Done, current and upcoming steps. |
| Card, well | `.ds-card`, `.ds-well` | Raised or sunken surfaces. |

Focus: every control shows a 2 px ring in `--ds-border-focused` when reached by keyboard.

## Where it is applied

- **Landing** (`landing/index.html`): all colors, spacing, radius and type use tokens; buttons, chips and section labels come from `components.css`.
- **"Agenda una demo" window:** follows the modal pattern: title in the header, actions on the right, Esc and focus return. It keeps its step-by-step flow. ADS advises against long multi-step flows inside a modal; if it grows, move it to its own page.
- **App demo, walkthrough and hero** (`product-ui/src/`): product scope tokens. In the demo, the status tabs and row checkboxes now work with the keyboard as ADS describes.

## Adding something new

1. Look for an existing token or component first.
2. If a value is missing, add a token in `tokens.css` under the right role, then use it.
3. Never paste a hex color or a pixel size into a page when a token exists.
