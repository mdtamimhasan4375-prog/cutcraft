# CutCraft Studio — Video Editing Service

Site #154 in MD Tamim Hasan's professional websites pipeline. An original
fictional Dhaka video-editing studio with Bangladesh-flavoured pricing in
taka (৳), bKash / Nagad / card checkout, and a book-a-project flow.

## Design
Cinematic dark charcoal/black studio theme (default) with electric coral-red
accent, lime timecode labels, film-strip perforations on project cards, an
animated timeline/scrubber hero, monospace timecode motifs and a dark/light
theme toggle persisted in localStorage. Phone-responsive throughout.

## Pages (19)
`index` (showreel poster + slideshow modal, animated stats, featured work,
services, process timeline, editors, testimonials) · `work` (search +
category/format filters, 5 sorts, grid/list toggle) · `project` (case study:
brief, deliverables, results, editor card, related projects, save, book
similar) · `services` (8 detailed services with per-minute/package pricing) ·
`pricing` (3 monthly plans + quote calculator: video type × length ×
turnaround × add-ons, save quote, book with estimate) · `book` (validated
brief form with live estimate) · `checkout` (bKash/Nagad/card validation,
promo CUT15 = 15% off, order confirmation with order ID + status timeline) ·
`editors` (search/sort, follow) + `editor` (profile, skills, their work,
follow/save, book editor) · `blog` + `article` · `about` · `contact`
(validated, reference code) · `faq` (accordion) · `login` / `signup` /
`forgot` (salted SHA-256 password hashes via crypto.subtle, reset-code flow) ·
`dashboard` (orders with status timeline, revision requests, saved projects,
followed editors, saved quotes, CSV export, profile/password settings) ·
`404`.

## Catalogue & images
22 portfolio projects across 6 categories (YouTube, Wedding, Corporate,
Ads & Social, Music Video, Documentary), each with client type, format,
duration, turnaround, views/rating, tags, brief, deliverables and results.
8 editors, 8 services, 3 plans, 6 blog posts, 4 testimonials, 8 FAQs.
All 40 photographs were downloaded from Pexels (Pexels License) into
`images/` at max 1100px wide — see `images/SOURCES.md` for every file,
subject, Pexels ID and source URL. Subjects were visually verified against
contact sheets before use. No hotlinking.

## Tech
Static HTML/CSS/JS (`style.css` + `app.js`, small HTML shells), GitHub Pages
compatible, phone-responsive. All state (accounts, session, brief, orders,
saved projects, follows, quotes, messages, theme) persists in localStorage
under the `cc_` prefix. Passwords are stored only as per-user salted SHA-256
hashes — never in plain text, never sent anywhere.
