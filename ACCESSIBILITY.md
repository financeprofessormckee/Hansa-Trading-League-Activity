# Accessibility Conformance Report

**Product:** Hansa (Friedman Economic Games, Proposal 27), West Texas A&M University, Paul and Virginia Engler College of Business
**Version:** Revised trading workspace, commit `880e9a4` (the published page matched this commit when tested)
**Report date:** 2026-12-19
**Assessment:** The activity meets every WCAG 2.2 and WCAG 2.1 Level A and AA criterion tested except one: **2.5.3 Label in Name (Level A)**. The "Cloth" and "Half" production-preset buttons have accessible names that do not contain their visible labels. The assessment covers the whole page, including every optional panel and a completed six-turn session. It does not cover the course platform or external hosting.

## Methods and limits

- Read the source (`index.html`, `styles.css`, `workspace.css`, `js/`, `assets/cob-brand.css`) against the W3C WCAG 2.1 and 2.2 Recommendations. Checked HTML structure, unique IDs, ARIA references, accessible names, roles, states and live regions.
- Used the published page in a Chromium-based browser. Opened every panel and state: all disclosures, the worked example, a preview, a refused or infeasible plan, the economy comparison, executed turns through to a completed session with the ledger, an invalid shipment quantity, and correct and incorrect self-check answers.
- Walked the page with the Tab key from the skip link back round to the skip link. Ran Invite, the share presets, Add and Remove shipment, Load worked example, Preview, Execute (six turns), Compare economies, Restart, each exercise and Check answer, and recorded where focus landed and what the status region announced after each.
- Checked reflow at 320 CSS pixels with every panel open, 200% root text size, and the WCAG 1.4.12 text-spacing overrides at 320 pixels, scripting a search for content wider than the viewport and for clipped text.
- Measured contrast with the WCAG relative-luminance formula, from computed colours on the live page and from the stylesheets for states that appear only after an action (hover, invalid, completed turns).
- No screen reader, speech-input software, forced-colours mode, physical phone or student testing was performed. Axe or a similar automated checker was not run.

## WCAG 2.1 conformance

Related criteria share a row when the evidence applies to all of them. Supports means the assessment found no failure. Not Applicable means the activity has no relevant content or action.

| SC | Criterion | Level | Status | Evidence |
|----|------|-------|--------|-------|
| 1.1.1 | Non-text Content | A | Supports | The seal has alternative text. The trading chart is an image with a title and a description of which routes are water and which are land, which matches the model in all three economies, and it points to the route table and production cards for costs and membership. The labor bars and decorative rules are hidden; the same figures are written beside them. Turn-progress dots carry hidden text ("Turn 2 completed"). |
| 1.2.1–1.2.5 | Time-based media | A, AA | Not Applicable | No audio or video. |
| 1.3.1–1.3.3 | Structure, sequence and cues | A | Supports | Landmarks, a labelled section navigation, one `h1`, section `h2`s and card `h3`s, a fieldset with legend for each shipment, labelled groups for each city's presets, description lists for costs and budgets, and captioned tables with row and column headers. Reading order matches the visual order. The chart legend ("Dashed blue: water. Dotted gray: land.") names line style as well as colour. |
| 1.3.4 | Orientation | AA | Supports | No orientation lock. |
| 1.3.5 | Input purpose | AA | Not Applicable | No personal information fields. |
| 1.4.1 | Use of Color | A | Supports | Gains and losses are signed numbers as well as green or red. Water and land routes differ in dash pattern, and planned cargo routes are drawn heavier. Each city on the chart is labelled Member, Invited or Outside. City cards say "League member" or show an Invite checkbox. Turn progress is also written as "Turn 2 of 6". |
| 1.4.2 | Audio Control | A | Not Applicable | No audio. |
| 1.4.3 | Contrast | AA | Supports | Every text pair passes; the lowest enabled pair is 5.33 to 1 (masthead college line). See measured pairs below. |
| 1.4.4 | Resize Text | AA | Supports | At 200% root text size the content wraps, no controls overlap, and nothing outside the scrolling tables overflows. |
| 1.4.5 | Images of Text | AA | Supports | Live text throughout, including the chart labels. The seal identifies the institution. |
| 1.4.10 | Reflow | AA | Supports | At 320 CSS pixels the page does not scroll horizontally with every panel open. The data tables scroll inside their own keyboard-focusable, labelled regions, which the criterion allows for data tables. The chart scales down to fit. |
| 1.4.11 | Non-text Contrast | AA | Supports | Field and button borders 4.47 to 1 or more, invalid-field border 7.21 to 1, focus outline 5.75 to 1 or more, water routes 6.89 to 1, land routes 6.89 to 1, city circles 13.94 to 1, turn-progress dots 4.11 to 1. The labor bars are not needed to read a value, because the figures are written beside them. Disabled controls are exempt. |
| 1.4.12 | Text Spacing | AA | Supports | With line height 1.5, paragraph spacing 2 em, letter spacing 0.12 em and word spacing 0.16 em at 320 pixels, nothing was clipped or overflowed. |
| 1.4.13 | Hover or Focus | AA | Supports | No content appears on hover or focus. |
| 2.1.1–2.1.2 | Keyboard and traps | A | Supports | Every control is a native button, link, checkbox, number field, menu or disclosure, reachable with Tab and operable from the keyboard. The table regions take focus so they can be scrolled from the keyboard. Focus moves past the last link back to the browser and the skip link. No traps. |
| 2.1.4 | Character shortcuts | A | Not Applicable | No single-character shortcuts. |
| 2.2.1–2.2.2 | Timing and motion | A | Not Applicable | No time limits, animation or automatic updates. Reduced-motion preferences also suppress transitions. |
| 2.3.1 | Flashes | A | Supports | No flashing content. |
| 2.4.1–2.4.3 | Bypass, title and focus order | A | Supports | A skip link is the first focusable item and becomes visible on focus, and a section navigation follows it. The page title names the activity. Tab order follows the visual order. Actions that rebuild or remove controls keep focus: inviting or removing a city returns focus to its rebuilt checkbox; Add shipment focuses the new row's Exporter; Remove shipment focuses the next row, or Add shipment; Load worked example and each exercise focus the plan heading; Compare economies focuses the comparison heading; Execute focuses Preview, or Restart after the sixth turn; an invalid preview focuses the first marked control. |
| 2.4.4 | Link Purpose | A | Supports | Section links, "Return to your plan" and the project-notes links name their destinations. |
| 2.4.5 | Multiple Ways | AA | Not Applicable | A single page; the section navigation is an extra aid. |
| 2.4.6–2.4.7 | Headings, labels and focus | AA | Supports | Descriptive headings and labels. Every focusable element, including headings that receive focus from a script, shows a 3-pixel blue outline. |
| 2.5.1–2.5.2 | Gestures and cancellation | A | Supports | Single-pointer clicks only, activated on release by native controls. |
| 2.5.3 | Label in Name | A | Does Not Support | Each city's production presets show "Cloth", "Half" and "Grain", but their `aria-label`s are "Set Alder grain labor share to 0 percent", "… to 50 percent" and "… to 100 percent". The "Grain" button's name contains "grain", but the "Cloth" and "Half" names contain neither word, so a speech-input user who says "click Cloth" or "click Half" cannot reach them (8 buttons across the four cities). To reproduce: inspect the accessible name of the Cloth button in Alder's card. Starting each name with the visible word ("Cloth: set Alder grain labor share to 0 percent") would fix it. Every other control's name contains its visible label, for example "Remove shipment 1" for "Remove" and "Check answer for exercise 1" for "Check answer". |
| 2.5.4 | Motion Actuation | A | Not Applicable | No device motion commands. |
| 3.1.1 | Page language | A | Supports | Root language is English. |
| 3.1.2 | Language of parts | AA | Not Applicable | English throughout. |
| 3.2.1–3.2.2 | Focus and input | A | Supports | Focus never changes context. Choosing a different economy restarts the session on the same page, which is a change of content; the text beside the menu says so beforehand, and the change is announced. |
| 3.2.3–3.2.4 | Consistency | AA | Supports | One page with consistent controls and terms. |
| 3.3.1–3.3.2 | Errors and labels | A | Supports | Every field has a visible label, and per-shipment labels add the shipment number for screen readers. Previewing an invalid plan marks each field `aria-invalid`, shows its message under it (linked with `aria-describedby`), announces the problem, and focuses the first marked control. A refused invitation is marked on its checkbox in the same way. The draft summary also lists the errors before preview. |
| 3.3.3 | Error Suggestion | AA | Supports | Messages give the allowed range or the remedy, for example "Enter a finite quantity from 0 to 200 units." or "Revise the plan or remove this invitation." |
| 3.3.4 | Error Prevention | AA | Not Applicable | No legal, financial or stored-data transactions. Executing a turn needs a fresh preview first. |
| 4.1.1 | Parsing | A | Supports | No duplicate IDs, including the generated cards, shipment rows and tables; every `aria-labelledby`, `aria-describedby` and `label for` target exists. Retained for WCAG 2.1 only. |
| 4.1.2 | Name, Role, Value | A | Supports | Native controls throughout. Turn progress exposes `aria-current="step"`, and disclosures use `details` and `summary`. |
| 4.1.3 | Status Messages | AA | Supports | One polite, atomic status region announces invitations, presets, shipment changes, previews (with refusals or departures), executed turns, comparisons, restarts, exercise loading, answer checks and the CSV download. |

## Additional WCAG 2.2 criteria

| SC | Criterion | Level | Status | Evidence |
|----|------|-------|--------|-------|
| 2.4.11 | Focus Not Obscured | AA | Supports | No sticky headers or overlays. |
| 2.5.7 | Dragging Movements | AA | Not Applicable | No dragging. |
| 2.5.8 | Target Size | AA | Supports | Buttons, fields, menus, summaries and the navigation and project links are at least 44 CSS pixels tall. Invite checkboxes are 20 pixels inside 44-pixel labels. The two "Return to your plan" links are 19 to 21 pixels tall but stand alone, at least 45 pixels from the centre to any other target, which meets the spacing exception. |
| 3.2.6 | Consistent Help | A | Not Applicable | No repeated help mechanism. |
| 3.3.7 | Redundant Entry | A | Not Applicable | The plan carries over between turns; nothing is asked for again. |
| 3.3.8 | Accessible Authentication | AA | Not Applicable | No authentication. |

## ADA Title II

The U.S. Department of Justice's April 2024 Title II rule adopts WCAG 2.1 Level AA as the technical standard for state and local government web content. This activity meets every criterion of that standard tested except 2.5.3 Label in Name, described above.

## Measured contrast

Ratios use WCAG relative luminance. The minimum is 4.5 to 1 for ordinary text, 3 to 1 for large text and for the non-text indicators at the end of the table.

| Element | Foreground | Background | Ratio | Result |
|---------|-----------|-----------|-------|--------|
| Page text and intro | #282c30 | #faf7ef | 13.14 | Pass |
| Cards, details and scoreboard text | #282c30 | #fffdf8 | 13.83 | Pass |
| Table headers | #282c30 | #f0ebe2 | 11.84 | Pass |
| Table captions and cells | #282c30 | #ffffff | 14.06 | Pass |
| Version badge | #282c30 | #fffaf2 | 13.53 | Pass |
| Draft summary | #282c30 | #edf2f5 | 12.47 | Pass |
| Draft summary, invalid | #282c30 | #fff3e9 | 12.89 | Pass |
| Eyebrows and section labels | #5c0025 | #faf7ef | 13.24 | Pass |
| Eyebrows, comparison section | #5c0025 | #f0ebe2 | 11.94 | Pass |
| Turn and score labels | #5c0025 | #fffdf8 | 13.94 | Pass |
| City numbers | #5c0025 | #efe9df | 11.74 | Pass |
| Links and skip link | #5c0025 | #ffffff | 14.17 | Pass |
| Muted text and stat labels | #595959 | #fffdf8 | 6.89 | Pass |
| Muted text, page | #595959 | #faf7ef | 6.54 | Pass |
| Muted text, comparison section | #595959 | #f0ebe2 | 5.90 | Pass |
| Preview hint | #595959 | #eee8df | 5.75 | Pass |
| Chart labels (Member, Outside) | #595959 | #ffffff | 7.00 | Pass |
| Chart city names | #2a2a2a | #ffffff | 14.35 | Pass |
| Chart city numbers, members | #ffffff | #5c0025 | 14.17 | Pass |
| Button text | #2a2a2a | #ffffff | 14.35 | Pass |
| Button text, hover | #2a2a2a | #f4eadb | 12.06 | Pass |
| Primary button | #ffffff | #5c0025 | 14.17 | Pass |
| Primary button, hover | #ffffff | #40001a | 17.03 | Pass |
| Gains | #1d6b35 | #fffdf8 | 6.44 | Pass |
| Gains in tables | #1d6b35 | #ffffff | 6.55 | Pass |
| Losses, errors and infeasible state | #9a3400 | #fffdf8 | 7.21 | Pass |
| Incorrect self-check feedback | #9a3400 | #faf7ef | 6.85 | Pass |
| Disabled preset buttons (exempt) | #757575 | #ffffff | 4.64 | Pass |
| Masthead university | #2a2a2a | #ffffff | 14.35 | Pass |
| Masthead college | #6b6b6b | #ffffff | 5.33 | Pass |
| Field and button borders | #767676 | #fffdf8 | 4.47 | Pass |
| Invalid-field border | #9a3400 | #fffdf8 | 7.21 | Pass |
| Focus outline (lowest background) | #1a5a9e | #eee8df | 5.75 | Pass |
| Water routes and invited-city outline | #1a5a9e | #fffdf8 | 6.89 | Pass |
| Land routes | #595959 | #fffdf8 | 6.89 | Pass |
| City circles | #5c0025 | #fffdf8 | 13.94 | Pass |
| Turn-progress dots | #827b71 | #fffdf8 | 4.11 | Pass |
| Labor bar, grain (not required; figures written beside it) | #a57522 | #fffdf8 | 4.00 | Pass |
| Labor bar, cloth (not required; figures written beside it) | #536479 | #fffdf8 | 5.96 | Pass |
