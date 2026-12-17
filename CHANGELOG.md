# Changelog

## Branch `upgrade-academic-portfolio` (2026-12-17)

### Added
- Centralized JSON content layer under `data/` (`profile.json`, `leadership.json`, `institutional-projects.json`, `impact-metrics.json`, `publications.json`, `patents.json`, `student-achievements.json`, `awards.json`, `courses.json`, `digital-platforms.json`, `maker-projects.json`, `collaborations.json`).
- Dedicated multipage academic & innovation sections:
  - `leadership.html` + `js/leadership.js`: 8 current leadership roles, 14 institutional labs with explicit status badges (`Operational`, `Under Development`, `Proposed`, `Under Discussion`), Innovation Ecosystem timeline, and Chart.js Impact Dashboard.
  - `research.html` + `js/research.js`: 21 Google Scholar works with domain/year/type filtering, APA Copy Citation & BibTeX export, legally classified IP (`Published / Examined Patent Application` vs `Registered Industrial Design`), and searchable Student Success Stories.
  - `learning-hub.html` + `js/learning-hub.js`: Dr. Kiran's Engineering Learning Hub (12 courses, local `localStorage` review tracking, Beam Bending quick simulator) and Digital Applications & EdTech Portfolio (`KineLab`, `COIL`, `IIT Delhi FDP 2.0`, `Design Thinking Workbench`).
  - `portfolio.html` + `js/portfolio.js`: Engineering & Maker 11-stage stories, Awards & FDP timeline, interactive Leaflet Global Engagement map, Unnat Bharat Abhiyan & UNICEF SDG community impact, and Insights infrastructure.
- Shared top navigation shell with keyboard-accessible dropdowns, Light/Dark theme persistence, breadcrumbs, modal viewer, and toast feedback (`js/site.js`).
- SEO assets: Schema.org `Person` JSON-LD, Open Graph tags, `sitemap.xml`, `robots.txt`.
- Audit and missing-evidence review report in `docs/AUDIT_AND_REVIEW_REPORT.md`.

### Changed
- Redesigned `style.css` around a restrained **Deep Navy + Off-White + Teal + Warm Gold** academic visual system (both Light and Dark modes), replacing arbitrary skill percentage bars with evidence-based competency categories.
- Upgraded `index.html` and `Design_Thinking.HTML` to share the unified navigation, palette, and footer while preserving existing anchor IDs and `Design_Thinking.HTML` URL compatibility.
- Updated Contact form to launch an honest pre-filled `mailto:` inquiry and copyable details without hardcoded service keys or simulated success.
