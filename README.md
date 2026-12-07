# Premium Developer Portfolio

A complete, modern, dark-themed personal developer portfolio built with **plain HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no Tailwind, no Bootstrap.

## What's included

| File | Purpose |
|------|---------|
| `index.html` | Semantic markup for all sections |
| `style.css`  | Design system, responsive layout, animations |
| `script.js`  | Interactivity: nav, scroll, form validation, modals, canvas background |
| `assets/fonts/` | Self-hosted Inter & Space Grotesk variable fonts |
| `assets/profile-placeholder.jpg` | Replace with your own photo |

## Run locally

1. Open your terminal in this folder.
2. Start a local server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open <http://localhost:8000> in your browser.

Or simply open `index.html` directly (a server is recommended for the self-hosted fonts and best experience).

## Sections

- Sticky navigation with mobile hamburger menu
- Hero with animated profile area and floating tech tags
- About Me
- Technical Skills (editable skill levels)
- Featured Projects with detail modals
- Experience / Journey timeline (editable placeholders)
- Working Approach
- Contact form with validation
- Footer with back-to-top button

## Customization guide

### Personal info
Search the HTML for these placeholders and replace them:

- `[YOUR EMAIL ADDRESS]`
- `[YOUR PHONE NUMBER]`
- `[Your University Name]`
- `[Start Year]` / `[Year]` / `[Course / Field of Study]`
- `https://github.com/[YOUR GITHUB URL]`
- `https://www.linkedin.com/in/[YOUR LINKEDIN URL]`

### Profile photo
Replace `assets/profile-placeholder.jpg` with your own image. Keep the filename or update the `src` in the hero `<img>` tag.

### Skill levels
In `index.html`, edit the `--level` custom property on each `.skill-bar__fill` (e.g., `style="--level:80%"`).

### Project links
Update the `href="#"` GitHub links in the project cards. The `View Details` modals are configured in `script.js` (`projectDetails` object).

### Colors
All brand colors are defined as CSS custom properties at the top of `style.css`:

```css
--bg-main: #0B0F19;
--bg-secondary: #111827;
--bg-card: #151D2D;
--accent: #EA6C36;
--accent-2: #F59E0B;
--text: #FFFFFF;
--text-secondary: #A1A1AA;
```

## HCI concepts demonstrated

1. **Visual hierarchy** — headings, contrast, scale, and accent color guide attention.
2. **Contrast & readability** — high-contrast text on dark backgrounds; WCAG-aware focus states.
3. **Affordance** — buttons, links, cards, and form controls have clear hover/focus feedback.
4. **Consistency** — shared design tokens, typography, spacing, and component styles.
5. **Feedback** — form validation messages, loading state, active nav indicator, hover transitions.
6. **Layout & spacing** — organized sections, whitespace, alignment, and responsive grids.
7. **Typography & icons** — readable variable fonts and recognizable iconography.
8. **Accessibility** — semantic HTML, skip link, keyboard navigation, focus-visible, ARIA labels, alt text, reduced-motion support.
9. **User needs & task flow** — clear paths to learn about you, review skills/projects, and contact you.

## Notes

- The contact form is front-end only. It validates input but does **not** send email. To make it functional, connect a backend such as Formspree, EmailJS, or your own API.
- The particle background respects reduced-motion preferences and pauses when the tab is hidden.
