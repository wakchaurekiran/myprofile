(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const App = window.PortfolioApp;

        Promise.all([
            App.fetchJSON('data/publications.json'),
            App.fetchJSON('data/patents.json'),
            App.fetchJSON('data/student-achievements.json')
        ]).then(function (res) {
            renderPublications(res[0]);
            renderPatents(res[1]);
            renderStudents(res[2].achievements || []);
        }).catch(console.error);
    });

    function buildApa(p) {
        return p.authors + ' (' + p.year + '). ' + p.title + '. ' + p.venue + '.' + (p.doi ? ' https://doi.org/' + p.doi : '');
    }

    function buildBibtex(p) {
        const key = (p.id || 'wakchaure' + p.year).replace(/[^a-zA-Z0-9]/g, '');
        const kind = p.type === 'Journal' ? 'article' : (p.type === 'Book Chapter' ? 'incollection' : 'inproceedings');
        const venueField = p.type === 'Journal' ? 'journal' : 'booktitle';
        return '@' + kind + '{' + key + ',\n' +
            '  author = {' + p.authors + '},\n' +
            '  title = {' + p.title + '},\n' +
            '  ' + venueField + ' = {' + p.venue + '},\n' +
            '  year = {' + p.year + '}' +
            (p.doi ? ',\n  doi = {' + p.doi + '}' : '') +
            '\n}';
    }

    function renderPublications(data) {
        const e = window.PortfolioApp.escapeHtml;
        const statsEl = document.getElementById('scholar-stats');
        if (statsEl && data.metrics) {
            statsEl.innerHTML =
                '<div class="metric-card"><div class="metric-value">' + data.metrics.totalCitations + '+</div><div class="metric-label">Total Citations</div><div class="metric-meta">Verified ' + e(data.lastVerified) + '</div></div>' +
                '<div class="metric-card"><div class="metric-value">' + data.metrics.hIndex + '</div><div class="metric-label">h-index</div><div class="metric-meta">Google Scholar (DdO3ybQAAAAJ)</div></div>' +
                '<div class="metric-card"><div class="metric-value">' + data.metrics.i10Index + '</div><div class="metric-label">i10-index</div><div class="metric-meta">' + data.metrics.recentCitationsSince2021 + ' citations since 2021</div></div>' +
                '<div class="metric-card"><div class="metric-value">' + data.metrics.totalIndexedWorks + '</div><div class="metric-label">Indexed Works</div><div class="metric-meta">Journals, Conferences &amp; Chapters</div></div>';
        }

        const domainSel = document.getElementById('pub-domain');
        const yearSel = document.getElementById('pub-year');
        const searchInp = document.getElementById('pub-search');
        const typePills = document.querySelectorAll('#pub-type-filters .filter-pill');
        const listEl = document.getElementById('pub-list');
        if (!listEl) return;

        const pubs = data.publications || [];
        if (domainSel) {
            (data.thematicAreas || []).forEach(function (d) {
                const opt = document.createElement('option');
                opt.value = d;
                opt.textContent = d;
                domainSel.appendChild(opt);
            });
        }
        if (yearSel) {
            const years = Array.from(new Set(pubs.map(function (p) { return p.year; }))).sort(function (a, b) { return b - a; });
            years.forEach(function (y) {
                const opt = document.createElement('option');
                opt.value = String(y);
                opt.textContent = String(y);
                yearSel.appendChild(opt);
            });
        }

        let activeType = 'all';

        function draw() {
            const q = (searchInp ? searchInp.value : '').trim().toLowerCase();
            const dom = domainSel ? domainSel.value : 'all';
            const yr = yearSel ? yearSel.value : 'all';

            const filtered = pubs.filter(function (p) {
                const matchType = activeType === 'all' || p.type === activeType;
                const matchDom = dom === 'all' || p.domain === dom;
                const matchYr = yr === 'all' || String(p.year) === yr;
                const blob = (p.title + ' ' + p.authors + ' ' + p.venue + ' ' + p.domain).toLowerCase();
                const matchQ = !q || blob.indexOf(q) !== -1;
                return matchType && matchDom && matchYr && matchQ;
            });

            if (!filtered.length) {
                listEl.innerHTML = '<div class="card"><p>No publications match the current filters.</p></div>';
                return;
            }

            listEl.innerHTML = filtered.map(function (p) {
                return '<article class="card">' +
                    '<div class="meta-row">' +
                    '<span class="badge badge-gold">' + e(p.year) + '</span>' +
                    '<span class="badge">' + e(p.type) + '</span>' +
                    '<span class="badge badge-neutral">' + e(p.domain) + '</span>' +
                    (p.citations > 0 ? '<span class="badge status-completed">' + e(p.citations) + ' Citations</span>' : '') +
                    '</div>' +
                    '<h3>' + e(p.title) + '</h3>' +
                    '<p><strong>Authors:</strong> ' + e(p.authors) + '</p>' +
                    '<p><strong>Venue:</strong> <em>' + e(p.venue) + '</em></p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.85rem;">' +
                    (p.doi ? '<a class="btn btn-primary btn-sm" href="https://doi.org/' + e(p.doi) + '" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> DOI: ' + e(p.doi) + '</a>' : '') +
                    '<button type="button" class="btn btn-outline btn-sm copy-apa" data-id="' + e(p.id) + '"><i class="fas fa-quote-right"></i> Copy APA</button>' +
                    '<button type="button" class="btn btn-outline btn-sm copy-bib" data-id="' + e(p.id) + '"><i class="fas fa-code"></i> Export BibTeX</button>' +
                    '</div>' +
                    '</article>';
            }).join('');

            listEl.querySelectorAll('.copy-apa').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const p = pubs.find(function (x) { return x.id === btn.dataset.id; });
                    if (!p) return;
                    navigator.clipboard.writeText(buildApa(p)).then(function () {
                        window.PortfolioApp.showToast('APA citation copied to clipboard');
                    });
                });
            });

            listEl.querySelectorAll('.copy-bib').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const p = pubs.find(function (x) { return x.id === btn.dataset.id; });
                    if (!p) return;
                    const bib = buildBibtex(p);
                    window.PortfolioApp.openModal(
                        'BibTeX Citation',
                        '<pre style="background:var(--bg-muted);padding:1rem;border-radius:0.5rem;overflow-x:auto;font-size:0.85rem;">' + e(bib) + '</pre>' +
                        '<button type="button" id="copy-bib-modal" class="btn btn-primary btn-sm" style="margin-top:0.85rem;"><i class="fas fa-copy"></i> Copy BibTeX</button>'
                    );
                    const cBtn = document.getElementById('copy-bib-modal');
                    if (cBtn) {
                        cBtn.addEventListener('click', function () {
                            navigator.clipboard.writeText(bib).then(function () {
                                window.PortfolioApp.showToast('BibTeX copied!');
                            });
                        });
                    }
                });
            });
        }

        draw();
        if (searchInp) searchInp.addEventListener('input', draw);
        if (domainSel) domainSel.addEventListener('change', draw);
        if (yearSel) yearSel.addEventListener('change', draw);
        typePills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                typePills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                activeType = pill.dataset.type || 'all';
                draw();
            });
        });
    }

    function renderPatents(data) {
        const grid = document.getElementById('patents-grid');
        const pills = document.querySelectorAll('#ip-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        const items = data.items || [];
        function draw(cat) {
            const list = cat === 'all' ? items : items.filter(function (i) { return i.classification === cat; });
            grid.innerHTML = list.map(function (ip) {
                const isDesign = ip.classification.indexOf('Design') !== -1;
                return '<article class="card ' + (isDesign ? 'card-accent-top' : 'card-gold-top') + '">' +
                    '<div class="meta-row">' +
                    '<span class="badge ' + (isDesign ? '' : 'badge-gold') + '">' + e(ip.classification) + '</span>' +
                    '<span class="badge badge-neutral">No. ' + e(ip.number) + '</span>' +
                    '</div>' +
                    '<h3>' + e(ip.title) + '</h3>' +
                    '<p>' + e(ip.description) + '</p>' +
                    '<p style="margin-top:0.55rem;font-size:0.84rem;"><strong>Inventors / Designers:</strong> ' + e(ip.inventors) + '</p>' +
                    '<p style="font-size:0.84rem;"><strong>Status:</strong> ' + e(ip.status) + ' &bull; <strong>Date:</strong> ' + e(ip.statusDate) + '</p>' +
                    '</article>';
            }).join('');
        }

        draw('all');
        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                draw(pill.dataset.cat || 'all');
            });
        });
    }

    function renderStudents(items) {
        const grid = document.getElementById('students-grid');
        const searchInp = document.getElementById('student-search');
        const yearSel = document.getElementById('student-year');
        const typePills = document.querySelectorAll('#student-type-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        if (yearSel) {
            const yrs = Array.from(new Set(items.map(function (i) { return i.year; }))).sort(function (a, b) { return b - a; });
            yrs.forEach(function (y) {
                const opt = document.createElement('option');
                opt.value = String(y);
                opt.textContent = String(y);
                yearSel.appendChild(opt);
            });
        }

        let activeType = 'all';

        function badgeForType(t) {
            if (t === 'Winner') return 'badge-gold';
            if (t === 'Runner-Up' || t === 'Finalist') return 'status-completed';
            if (t === 'Qualified') return 'status-under-development';
            return 'badge-neutral';
        }

        function draw() {
            const q = (searchInp ? searchInp.value : '').trim().toLowerCase();
            const yr = yearSel ? yearSel.value : 'all';

            const filtered = items.filter(function (item) {
                const matchT = activeType === 'all' || item.achievementType === activeType;
                const matchY = yr === 'all' || String(item.year) === yr;
                const blob = (item.team + ' ' + item.students + ' ' + item.department + ' ' + item.projectTitle + ' ' + item.competition).toLowerCase();
                const matchQ = !q || blob.indexOf(q) !== -1;
                return matchT && matchY && matchQ;
            });

            if (!filtered.length) {
                grid.innerHTML = '<div class="card"><p>No student achievements match your filter.</p></div>';
                return;
            }

            grid.innerHTML = filtered.map(function (s) {
                return '<article class="card card-accent-top">' +
                    '<div class="meta-row">' +
                    '<span class="badge ' + badgeForType(s.achievementType) + '">' + e(s.achievementType) + ': ' + e(s.result) + '</span>' +
                    '<span class="badge badge-neutral">' + e(s.year) + '</span>' +
                    '</div>' +
                    '<h3>' + e(s.team) + ' &mdash; ' + e(s.projectTitle) + '</h3>' +
                    '<p><strong>Competition:</strong> ' + e(s.competition) + '</p>' +
                    '<p><strong>Students / Cohort:</strong> ' + e(s.students) + ' (' + e(s.department) + ')</p>' +
                    '<p><strong>Recognition / Prize:</strong> ' + e(s.prize) + '</p>' +
                    '<p><strong>Mentoring Role:</strong> ' + e(s.mentorRole) + '</p>' +
                    '<p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.45rem;"><strong>Evidence:</strong> ' + e(s.evidence) + '</p>' +
                    '</article>';
            }).join('');
        }

        draw();
        if (searchInp) searchInp.addEventListener('input', draw);
        if (yearSel) yearSel.addEventListener('change', draw);
        typePills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                typePills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                activeType = pill.dataset.type || 'all';
                draw();
            });
        });
    }
})();
