---
name: Brian Shef, tools I built for my own workflow
description: A near-black change log of public projects, divided by hairlines, with one orange accent.
world: "seed:93d5bfef65059eed"
colors:
  ground: "#0a0a0b"
  raised: "#101012"
  hairline: "#232327"
  hairline-strong: "#2f2f35"
  text: "#f4f4f5"
  muted: "#a1a1a9"
  dim: "#8a8a93"
  signal-orange: "#ff5a1f"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.6
  code:
    fontFamily: "Red Hat Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  xs: "2px"
  sm: "4px"
  md: "5px"
  lg: "8px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "30px"
  xl: "56px"
  rail: "272px"
components:
  rail-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "7px 0"
  rail-link-active:
    textColor: "{colors.text}"
  entry:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.muted}"
    padding: "30px 0"
  command-bar:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "13px 16px"
  copy-button:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 14px"
  copy-button-hover:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ground}"
  tab:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  tab-selected:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ground}"
  open-link:
    textColor: "{colors.signal-orange}"
    typography: "{typography.label}"
  tag-pill:
    textColor: "{colors.dim}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

# Design System: Brian Shef, tools I built for my own workflow

## Overview

**Creative North Star: "The Change Log"**

The page is a change log. Each public project is one dated-feeling entry, and the owner's work reads like release notes from someone who ships. A slim left rail holds the name and navigation. The main column is a stack of entries divided by hairline rules, with the kind of thing ("Installer", "Claude Code mod", "Website") sitting in a quiet left column and the title, one honest paragraph, and orange open links on the right.

The mood is minimal, serious, and exact: near-black ground, thin lines, plain grotesk type, one orange accent. It refuses the portfolio template (a centered hero over a card grid) and any themed novelty world such as a subway map, engineering drawings, or segment displays; the owner rejected those as gimmicks that cost credibility with developer peers. There is no glow, no gradient, no purple, and no green.

**Key Characteristics:**
- Single dark theme (`color-scheme: dark`); no light mode exists.
- Structure comes from 1px hairlines and whitespace, never from cards or shadows.
- One accent, orange, used only for links, the active state, selection, and focus.
- Sans for everything; mono only for the install command and tag pills.
- Large tight headline, then calm 15 to 17px reading text.

## Colors

A near-neutral dark scale with a single saturated orange; the neutrals do all the structural work and orange is rationed.

### Primary
- **Signal Orange** (#ff5a1f): Open links, the active rail dot, the selected tab fill, text selection, focus rings, the skip link, and the copy button hover fill. Text on an orange fill is Ground (#0a0a0b).

### Neutral
- **Ground** (#0a0a0b): Page background and text on orange fills.
- **Raised** (#101012): The install command bar only.
- **Hairline** (#232327): Entry dividers, section rules, rail edge, panel rows.
- **Hairline Strong** (#2f2f35): Borders on interactive or inset elements (command bar, buttons, tabs, tag pills).
- **Text** (#f4f4f5): Headline, entry titles, active nav, button text.
- **Muted** (#a1a1a9): Body paragraphs, ledes, inactive nav and tabs.
- **Dim** (#8a8a93): Kind labels, notes, tag pills, the lowest-emphasis text.

### Named Rules
**The One Orange Rule.** Orange appears only on things you can act on or that mark where you are: links, the current section, the selected tab, focus. It is never decoration and never a background wash.

**The Hairline Rule.** Separation is a 1px line in Hairline or Hairline Strong. Do not substitute a card, a fill, or a shadow.

## Typography

**Display and Body Font:** Schibsted Grotesk (variable 100 to 900, self-hosted woff2, latin and latin-ext), falling back to system-ui. Plain and sturdy, used at weight 600 for everything that is a heading and 400 to 500 elsewhere.
**Mono Font:** Red Hat Mono (self-hosted), falling back to ui-monospace. Reserved for the install command and tag pills.

### Hierarchy
- **Display** (600, clamp(2.5rem, 5.6vw, 4.5rem), line-height 1, tracking -0.04em, max 14ch, balanced): The single page headline.
- **Headline** (600, 32px, 1.15, -0.03em): Section titles ("Skill teams", "About").
- **Title** (600, 28px, 1.2, -0.02em): Entry titles.
- **Lead** (400, 20px, Muted, max 52ch): The sentence under the headline.
- **Body** (400, 17px, 1.6, Muted, max 62ch, pretty wrap): Entry and about paragraphs.
- **Label** (500, 14 to 15px): Buttons, tabs, open links, kind labels (kind labels at 400, Dim).
- **Code** (400, 13px, 1.5, Red Hat Mono): The install command.

## Layout

A two-column shell: a 272px sticky left rail (full viewport height, 36px 32px padding, 1px right hairline) and a fluid main column capped at 1040px with side padding `clamp(24px, 6vw, 96px)`, top 56px, bottom 120px.

Each entry is a grid of a 140px kind column and a fluid body, 24px gap, 30px vertical padding, with a top hairline. Skill-team rows use three columns (up to 260px name, fluid description, auto tag). Sections after the entries open with a hairline, 36px margin and 72px top padding. Spacing is built from 8, 12, 16, 20, 24, 30, 56 and 72px steps.

Below 860px the shell collapses to one column: the rail becomes a static wrapping bar with a bottom hairline, entries stack with a 6px gap, the command bar stacks its copy button full width at 44px minimum height, nav links gain 12px vertical padding, and team rows become single column.

## Elevation & Depth

Flat. There are no shadows anywhere; depth is the single step from Ground to Raised (#101012) on the command bar plus 1px borders. Motion is the only other depth cue: the headline fades up 10px over 0.8s on load (`cubic-bezier(.16, 1, .3, 1)`), open-link arrows nudge 4px right on hover (0.25s), and color transitions run 0.2s. All of it is gated behind `prefers-reduced-motion: no-preference`; reduce turns transitions off and smooth scrolling off.

## Shapes

Mostly square and ruled. Radii are small and functional: 8px on the command bar, 5px on the copy button, 4px on the skip link, 2px on focus outlines. The only fully round forms are the pill tabs and tag pills (999px) and the 6px active-section dot in the rail. Icons are 16px inline SVG strokes (1.5px, round caps), not glyphs.

## Components

### Rail
A quiet name (18px, 600) over a stacked nav of 15px Muted links. The current section turns Text and gains a 6px Signal Orange dot before it. Hover turns links to Text over 0.2s.

### Entry
The change-log unit: top hairline, a Dim kind label at left, then a 28px title, a Muted paragraph, an optional note, and a row of open links. Entries have no background or border box.

### Open Link
Orange, 15px, weight 500, followed by a 16px stroke arrow. Hover underlines (4px offset) and slides the arrow 4px right.

### Command Bar
The install command: Raised fill, 1px Hairline Strong border, 8px radius, Red Hat Mono 13px with break-all wrapping, and an inset copy button (5px radius, transparent, 1px Hairline Strong). Button hover fills Signal Orange with Ground text. The label swaps to "Copied" for 1.8s and is announced politely.

### Tabs
Pill buttons (999px, 8px 16px, 14px 500) in a wrapping row. Inactive are Muted with a Hairline Strong border; hover lifts text to Text and border to Dim; selected fills Signal Orange with Ground text. Arrow keys move selection. The panel below is a hairline-topped list of rows (name, description, mono tag pill) and is itself focusable.

### Focus
A 2px Signal Orange outline at 3px offset on every focusable element.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px hairlines (#232327 for rules, #2f2f35 for controls) and generous whitespace.
- **Do** keep orange (#ff5a1f) to links, the active state, selection, and focus, with Ground (#0a0a0b) text on any orange fill.
- **Do** keep entries as ruled rows with a kind column; add a project by adding an entry, not by changing the layout.
- **Do** keep Red Hat Mono to commands and tag pills, and everything else in Schibsted Grotesk.
- **Do** keep every transition and animation behind the reduced-motion gate.

### Don't:
- **Don't** introduce purple, neon green, glows, gradients, or box shadows.
- **Don't** wrap entries in cards or build a tile grid or a centered hero.
- **Don't** use a themed or novelty metaphor (subway map, drawings, segment displays); the owner rejected them as gimmicks.
- **Don't** pad the page with invented metrics, testimonials, or placeholder projects.
- **Don't** add a light theme or a second accent color without an explicit owner decision.
