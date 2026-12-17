# Dr. Kiran N. Wakchaure — Academic Leadership, Innovation & Digital Engineering Portfolio

Live Website: https://wakchaurekiran.github.io/myprofile/index.html  
Repository: https://github.com/wakchaurekiran/myprofile

## Architecture (GitHub Pages Compatible)
This static multipage portfolio separates presentation from verified structured data using lightweight HTML5, CSS3, modern JavaScript, Chart.js, and Leaflet.

- `index.html` — Homepage, Hero, Latest Updates, About Me, Evidence-Based Competencies, Impact Snapshot, Contact
- `leadership.html` — Academic Leadership Roles (8 current + prior roles), Institutional Labs Portfolio (14 initiatives), Innovation Ecosystem & Chart.js Impact Dashboard
- `research.html` — Research Portfolio (21 Scholar works with APA/BibTeX export), Patents & Registered Designs, Searchable Student Success Stories
- `learning-hub.html` — Dr. Kiran's Engineering Learning Hub (12 courses + local browser progress tracking + beam simulator) & Digital/EdTech Applications Portfolio
- `portfolio.html` — Engineering & Maker Portfolio (11-stage stories), Recognitions & FDP Timeline, Interactive Global Engagement Map (Leaflet), Community/UBA SDG Impact, Insights Infrastructure
- `Design_Thinking.HTML` — Interactive 5-Stage Design Thinking Workbench (Empathy, Define, Ideate, Prototype Canvas, Concept Quiz)
- `data/*.json` — Centralized factual records (`profile.json`, `leadership.json`, `institutional-projects.json`, `impact-metrics.json`, `publications.json`, `patents.json`, `student-achievements.json`, `awards.json`, `courses.json`, `digital-platforms.json`, `maker-projects.json`, `collaborations.json`)

## Updating Content
1. Edit the corresponding JSON file inside `data/` (for example, add a new publication to `data/publications.json` or update dashboard counts in `data/impact-metrics.json`).
2. Keep `lastVerified` / `lastUpdated` dates current and clearly distinguish verified items from proposed/pending items.
3. For Insights/Blog articles, add approved entries to `data/collaborations.json` under `insights.posts`.
4. Preview locally with any static server before merging into `main`:
   ```bash
   python -m http.server 8765
   ```
5. Commit and push to GitHub Pages.
