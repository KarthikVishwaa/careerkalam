# Hostinger live-site snapshot

This folder is **not source code** — the original source for careerkalam360.com's
main site was lost (never committed, only ever lived on the machine that built
it). This is a versioned copy of the compiled `public_html` actually deployed to
Hostinger, kept here so future edits to it (like the Social Proof YouTube field)
have git history instead of being silent overwrites, and so a bad upload can be
rolled back to a known-good snapshot.

Edits to the minified bundles in here are done by locating the relevant
component's compiled code and patching it directly (no build step available —
there's no source to rebuild from). Each edited `.js`/`.css` file is renamed
with a new suffix when its content changes, and every cross-reference to that
filename (other chunks import shared code from the main bundle by exact
filename; `index.html`; the admin panel's live-preview iframe) is updated to
match — `.htaccess` caches hashed filenames for a year as `immutable`, so an
unchanged filename never picks up new content in a visitor's browser.

`stream-selection/` inside `public_html/` **is** built from real source —
see `../stream-compass-app/`.
