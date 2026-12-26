# Polish the phone layout

The redesign is finished and its phone layout already works. Make the changes below and nothing else. Don't rebuild sections, and don't change anything at 900px and wider.

`docs/mobile-reference.html` shows the target at 390px wide. It has no animations. Use it for the hero, menu and Contact. The drawings in this repo are different from the ones in it, and **the repo's drawings are the right ones to keep**.

Follow `AGENTS.md`: stay on the `redesign` branch, use pnpm, and don't push or merge. `MOBILE_PROMPT.md` and `docs/` are new and uncommitted. That's expected.

Tell me your plan before changing anything.

## 1. Hero

In `Hero.tsx` and the type tokens in `globals.css`:

- Put the two buttons side by side on phones. They stack now. Each takes half the row.
- Below 900px, the second button reads "Résumé". Its accessible name stays "Download résumé".
- Make my name larger, so "Vargas" nearly fills the row: about 66px on a 390px screen. It is about 57px now. It must not overflow at 360px.
- Reduce the empty space between the buttons and the top of my head to about 24 to 32px.

## 2. Menu

`MobileMenu.tsx` is a short dropdown now. Make it fill the screen:

- `ink` background covering the full height (`100dvh`), with the logo and close button in the same place as the closed nav.
- Projects, Experience, Certifications and Contact in the display font at about 33px, with rows of at least 64px. "Certifications" must fit at 360px.
- GitHub and LinkedIn below them, side by side, at normal text size.
- The page behind doesn't scroll while the menu is open.
- Keyboard focus stays inside while it's open. Escape closes it and returns focus to the button. Tapping a link closes it and goes to that section.
- The button says "Close" while open.
- It closes if the screen becomes 900px or wider.
- Any opening motion is short and turned off for `prefers-reduced-motion`.

## 3. Small text in the drawings

On a 360px screen, a lot of the drawing text is too small. Bring all of it to **at least 14px as displayed**, except the labels on EcoGrade's detection boxes, which can be 12px.

Smallest text measured at 360px:

| Drawing | Too small now |
|---|---|
| EcoGrade | "Contamination" 11.7px, detection labels 11px |
| Splittr | "Paid" 13.5px |
| Lifestream | Blood types 13.6px, "Blood type needed" 12.7px, "Available" and "Priority match" under 13px |
| Inventory System | Item names and prices 13.6px, quantities 12.7px, "Time to reorder" under 13px |
| Leave Management System | "Vacation leave" and "Sick leave" 11.2px, "Sample employee" 12px, "Record leave" 12.8px |
| Event Booking | Weekdays 11.2px, plus most labels in the booking details |

- Only change the compact versions.
- Make room by using taller drawings, more line height or fewer words. Don't let text overlap or get cut off.
- Where there still isn't room, drop the least important label. In Leave Management, "Sample employee" can go.
- At 768px, no drawing text should be under 13px. Event Booking's legend is 11px there now.
- Keep every animation working, with the same order and timing.

## 4. Contact

- Make "Send message" full width on phones.

## 5. UnderwaterXplorers

- Below 900px, give the text block the same blue as the top of the ocean at night, so the text and the scene read as one block. It is `ink` now.

## Check before you finish

- `pnpm lint` and `pnpm build` pass, and `/` is still static.
- Look at the page at 360, 390, 430, 768, 899, 900 and 1440px. No sideways scrolling at any of them.
- 1440px looks exactly the same as before. Compare screenshots.
- Measure the displayed size of the drawing text at 360px and 768px, and give me the smallest size per drawing.
- Go through the menu using only the keyboard.
- Play and replay all eight animations at 390px.
- Don't submit the contact form to the live service.

Then delete `docs/mobile-reference.html` and this file, update `SPEC.md` if anything it says is now wrong, and make small commits.
