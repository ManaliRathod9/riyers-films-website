# The Director’s Desk — Contact

Scope: Contact route, new scoped Contact component and styles, and a pathname-specific footer closing statement. Other pages retain the shared footer CTA. Original assets are unmodified.

Original image: `/assets/team-about2.webp`, inspected visually and retained in the source asset manifest. It shows a discussion with script pages. Contact destinations and company location are preserved from `docs/source/contact.html`, `data/site.json`, and the existing footer.

No submission service or backend exists. The clearly labeled email inquiry action opens a mailto draft with the selected inquiry subject and a starting outline. It does not transmit data or claim successful submission. Actual sending depends on the visitor’s configured email application.

Validation: production build, TypeScript, and source verification pass (69 media references, zero integrity failures, 16 film/trailer links and four social destinations preserved). `scripts/test-contact.mjs` verifies changing animation values, mouse parallax, pause/resume, selected email subjects, original contact/social destinations, actual Tab navigation and focus outlines, content entrance, image loading, no overflow at 768/390/320px, reduced motion, and Contact-only footer behavior. Screenshots: `contact-desktop.png`, `contact-mobile.png`.

An exploratory cross-page check observed a pre-existing hydration mismatch in FilmsHero when loading `/films` with reduced motion. That unrelated component was not modified. Contact reduced-motion checks have no browser errors; the unchanged Films footer is checked under normal motion.

No emails or WhatsApp messages were sent, and no site was deployed.
