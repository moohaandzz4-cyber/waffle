# waffle

A waffle being built in front of you: the waffle drops, the sauce pours and spreads, toppings land, a kraft sleeve wraps it, then the whole thing separates into an exploded view with labels and snaps back together.

- Pure HTML + CSS for the whole animation (one 16s CSS timeline). ~20 lines of JS only for the replay button.
- No libraries, no WebGL, no images: every shape is inline SVG, gradients and CSS.
- Phone-first layout, with a two-column desktop layout at >=900px.
- Respects prefers-reduced-motion (shows the finished product, static).

Files: `index.html`, `styles.css`, `app.js`, `fonts/` (Cairo, self-hosted, SIL OFL).
