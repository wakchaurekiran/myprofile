# Website Audit, Missing Evidence & Review Report

**Branch:** `upgrade-academic-portfolio`  
**Date:** 2026-12-17  
**Target Live Site:** `https://wakchaurekiran.github.io/myprofile/index.html`

---

## 1. Repository Audit Summary & Improvements
- **Legacy Issues Resolved:** Replaced single-page monolith + mismatched inline styling on `Design_Thinking.HTML` with a unified Deep Navy, Off-White, Teal, and Warm Gold theme supporting Light & Dark modes (`style.css` + `js/site.js`).
- **Centralized Maintainability:** Extracted profile, leadership, institutional labs, metrics, publications, patents, student achievements, courses, EdTech platforms, maker projects, and global/community items into `data/*.json`.
- **Competency Representation:** Replaced arbitrary skill percentage bars (`100%`, `80%`, `50%`) with evidence-based competency categories tied directly to certifications, publications, and consultancy projects.
- **Role & Status Integrity:** Excluded "Research and PhD Coordinator" from current roles as instructed; separated `Operational` labs from `Under Development`, `Proposed`, and `Under Discussion` initiatives.
- **SEO & Accessibility:** Added semantic landmarks, skip-to-content link, ARIA dropdown states, `sitemap.xml`, `robots.txt`, canonical tags, Open Graph tags, and Schema.org `Person` JSON-LD.

---

## 2. Unverified Claims & Institutional Figures Requiring Your Approval
The following items from your master prompt are included with explicit `"Subject to Verification"` or `"Reported"` markers and **should be verified against official records before merging to `main`**:

| Category | Metric / Claim | Current Status in Repo | Needed for Full Verification |
|---|---|---|---|
| Impact Dashboard | SIH 2026: 445 internal teams, ~2,600 participants, 65 registered teams | Marked `Subject to Verification` | Official IIC / SIH internal screening summary |
| Impact Dashboard | Smart Kopargaon Hackathon (~200 teams), DIPEX 2026 (355 teams), Vishwakarma 2026 Stage 3 (16 teams) | Marked `Subject to Verification` | Event report / qualified teams list |
| Impact Dashboard | Maker Bhavan Foundation ₹38 lakh grant (5 years); ₹1.65 lakh Tinkerers' Lab consultancy (as of 30 Nov 2026) | Marked `Reported` | Sanction order summary / consultancy ledger confirmation |
| Student Success | Team Technovexxa (Om Kadam & Vedant Jagtap) — 1st Rank, ₹60,000 at TiH Physical AI i-Hack (E-Summit'26, IIT Bombay) | Marked `Reported` | Team photo & IIT Bombay certificate / link |
| Student Success | AAKRUTI 2026 – AquaSentinel & Outstanding College Participation | Marked `Reported` | Team member names & Dassault Systèmes verification link |
| Recognition | SOLIDWORKS Academic Fellow (December 2026) | Marked `Reported` | Official Fellow badge / announcement link |
| Leadership | President IIC 8.0, EDC Coordinator, Tinkerers' Lab In-charge, UBA Coordinator, M.Tech. CSE Coordinator, Conference Chair SIESM 2026 | Listed as Current Roles | Institutional office orders / SIESM 2026 webpage URL |
| EdTech Apps | Makerspace ICPAS & Sanjivani Innovation Front | Listed as `Institutional / URL Pending Verification` | Public demo URL (if available) & non-confidential screenshots |

---

## 3. Missing Photographs, Documents & URLs Requested
To enrich the portfolio without using stock photos or placeholders, please provide any of the following assets inside `assets/` when ready:
1. **High-resolution professional headshot** (currently reusing `knw_1.png`).
2. **SOLIDWORKS Academic Fellow badge / recognition letter** (Dec 2026).
3. **IIT Delhi FDP 2.0 & FruitFull photographs** (5–11 Dec 2026).
4. **BITS Pilani LEAD-Academics photographs / certificate** (22–25 Mar 2026).
5. **Tinkerers’ Lab inauguration & student activity photos** (9 Feb 2026).
6. **Student competition photos** (Team Technovexxa at IIT Bombay, AAKRUTI AquaSentinel, DIPEX, e-Yantra, POTY).
7. **DOIs for 2024–2026 publications** (14 recent Scholar entries currently link cleanly via Google Scholar rather than guessed DOIs; 7 earlier papers from `resume_9_3.pdf` have verified DOIs).
8. **3D `.glb` / `.gltf` CAD models** if you want interactive `<model-viewer>` embeds enabled on `portfolio.html`.
10. **Certificate photographs for the 10 entries in `Credentials` (`#credentials`):** Please attach the certificate photos (including both photos of the Best Presentation Award, Lab to Market Certificate of Completion, LEAD Academics, Design as Problem Solving, AAKRUTI 2026 Certificate of Excellence, IIT Gandhinagar FSP, IIT Kharagpur CAD–CAM, and AMM/IEI membership certificates). Once attached, they will be rotated/cropped, masked for membership IDs/certificate numbers/QR codes, saved under `assets/certificates/`, and linked via `View Certificate` buttons. (The DST–GDC I-NCUBATE Cohort 05 selection email remains private.)
