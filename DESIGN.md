# Gate to Life design system

## Intent

An editorial study desk for a student who is publishing what they learn. Calm enough for a long proof; distinctive enough to feel personal. The website itself should not distract from studying.

## Visual grammar

Paper-white and graphite themes share the same layout, with cobalt as the only primary accent. Rule lines organize the page. Rows are preferred for question lists; cards are reserved for a daily collection, a progress summary, and the actual study paper. No gradients, glass panels, stock imagery, decorative metric cards, or repetitive icon tiles.

Keep the original sidebar, homepage illustration, subject grid, and progress ring. The user requested restoring this layout. The brand is text only: do not restore the arch logo beside the name or in the favicon. Numerical labels identify real questions and sets, not decorative section numbers.

## Type and spacing

Newsreader headings and italic emphasis give the journal its character. Public Sans serves reading and controls. IBM Plex Mono identifies small metadata and code. Fonts are local assets. Use generous reading line height, a narrow explanation column, and a clear gap between prompt, choices, feedback, and solution.

The desktop navigation is a fixed quiet sidebar. On small screens, navigation becomes a labelled horizontal strip. Question options remain full-width touch targets. Mathematical blocks and code scroll inside their own containers rather than widening the page.

## Interaction

Never use Lucide React. The existing original SVG icons use consistent 24-unit geometry and 1.6-unit strokes. Theme toggle takes one click and announces its action. Correctness is expressed with labels and symbols as well as colour. No answer is checked merely by choosing it.

The homepage SplitText entrance uses GSAP and the React Bits pattern. Respect reduced motion, clean up split nodes, and keep content readable before hydration. Use short CSS transitions for controls. No continuous animation or scroll interception.

## Design references

- Impeccable: https://github.com/pbakaus/impeccable — specificity, hierarchy, critique, audit, and responsive polish.
- awesome-design-md: https://github.com/VoltAgent/awesome-design-md — explicit, reviewable design decisions.
- Notion analysis: https://getdesign.md/notion/design-md — calm reading surfaces and restrained chrome, used as a reference rather than a copied interface.
- React Bits: https://github.com/DavidHDev/react-bits — SplitText interaction pattern; see third-party notices.

## Review gates

Both themes must have legible text and visible focus. Review desktop, mobile, reduced motion, and zoom. Check actual learning interactions, not only the homepage. Empty states explain the next useful action. Keep progress counts real, and state storage limitations where users can act on them.
