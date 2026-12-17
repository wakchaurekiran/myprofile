(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const App = window.PortfolioApp;

        Promise.all([
            App.fetchJSON('data/leadership.json'),
            App.fetchJSON('data/institutional-projects.json'),
            App.fetchJSON('data/impact-metrics.json')
        ]).then(function (res) {
            renderRoles(res[0].currentRoles || [], res[0].previousRoles || []);
            renderLabs(res[1].initiatives || []);
            renderImpact(res[2]);
        }).catch(console.error);

        renderInnovationTimeline();
    });

    function renderRoles(current, previous) {
        const curEl = document.getElementById('current-roles-grid');
        const prevEl = document.getElementById('previous-roles-grid');
        const e = window.PortfolioApp.escapeHtml;

        if (curEl) {
            curEl.innerHTML = current.map(function (r) {
                return '<article class="card card-accent-top">' +
                    '<div class="meta-row"><span class="badge status-operational">Current Role</span><span class="badge badge-gold">' + e(r.period) + '</span></div>' +
                    '<h3>' + e(r.title) + '</h3>' +
                    '<p style="font-weight:600;color:var(--teal-700);margin-bottom:0.6rem;">' + e(r.organization) + '</p>' +
                    '<p><strong>Responsibilities:</strong> ' + e(r.responsibilities.join(' ')) + '</p>' +
                    '<p style="margin-top:0.45rem;"><strong>Strategic Objective:</strong> ' + e(r.strategicObjectives.join(' ')) + '</p>' +
                    '<p style="margin-top:0.45rem;"><strong>Outcomes:</strong> ' + e(r.outcomes.join('; ')) + '</p>' +
                    '<p style="margin-top:0.45rem;font-size:0.8rem;color:var(--text-muted);"><strong>Evidence:</strong> ' + e(r.evidence) + '</p>' +
                    '</article>';
            }).join('');
        }

        if (prevEl) {
            prevEl.innerHTML = previous.map(function (p) {
                return '<div class="timeline-item card">' +
                    '<div class="meta-row"><span class="badge badge-neutral">Previous Appointment</span><span class="badge badge-gold">' + e(p.period) + '</span></div>' +
                    '<h3>' + e(p.title) + ' &mdash; ' + e(p.organization) + '</h3>' +
                    '<p>' + e(p.description) + '</p>' +
                    '</div>';
            }).join('');
        }
    }

    function renderLabs(initiatives) {
        const grid = document.getElementById('labs-grid');
        const pills = document.querySelectorAll('#lab-status-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        function statusClass(s) {
            return 'status-' + s.toLowerCase().replace(/\s+/g, '-');
        }

        function draw(filter) {
            const list = filter === 'all' ? initiatives : initiatives.filter(function (i) { return i.status === filter; });
            grid.innerHTML = list.map(function (item) {
                return '<article class="card">' +
                    '<div class="meta-row">' +
                    '<span class="badge ' + statusClass(item.status) + '">' + e(item.status) + '</span>' +
                    '<span class="badge badge-neutral">' + e(item.timeline) + '</span>' +
                    '</div>' +
                    '<h3>' + e(item.title) + '</h3>' +
                    '<p>' + e(item.objective) + '</p>' +
                    '<p style="margin-top:0.5rem;font-size:0.85rem;"><strong>Outcomes:</strong> ' + e(item.outcomes) + '</p>' +
                    '<div style="margin-top:0.9rem;">' +
                    '<button type="button" class="btn btn-outline btn-sm open-lab-btn" data-id="' + e(item.id) + '">View Case Study <i class="fas fa-arrow-right"></i></button>' +
                    '</div>' +
                    '</article>';
            }).join('');

            grid.querySelectorAll('.open-lab-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const item = initiatives.find(function (x) { return x.id === btn.dataset.id; });
                    if (!item) return;
                    window.PortfolioApp.openModal(
                        item.title,
                        '<div class="meta-row"><span class="badge ' + statusClass(item.status) + '">' + e(item.status) + '</span><span class="badge badge-gold">' + e(item.timeline) + '</span></div>' +
                        '<p><strong>Project Objective:</strong> ' + e(item.objective) + '</p>' +
                        '<p style="margin-top:0.6rem;"><strong>Institutional Need:</strong> ' + e(item.need) + '</p>' +
                        '<p style="margin-top:0.6rem;"><strong>My Role &amp; Contribution:</strong> ' + e(item.role) + '</p>' +
                        '<p style="margin-top:0.6rem;"><strong>Technology &amp; Infrastructure:</strong> ' + e(item.infrastructure) + '</p>' +
                        '<p style="margin-top:0.6rem;"><strong>Collaborating Organisations:</strong> ' + e(item.collaborators) + '</p>' +
                        '<p style="margin-top:0.6rem;"><strong>Expected / Achieved Outcomes:</strong> ' + e(item.outcomes) + '</p>' +
                        '<p style="margin-top:0.6rem;font-size:0.85rem;color:var(--text-muted);"><strong>Documentation / Verification Note:</strong> ' + e(item.evidence) + '</p>'
                    );
                });
            });
        }

        draw('all');
        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                draw(pill.dataset.status || 'all');
            });
        });
    }

    function renderInnovationTimeline() {
        const events = [
            { year: '2026', title: 'SIH 2026 Internal Hackathon & Nominations', detail: '445 internal teams (~2,600 student participants); 65 teams registered for national Smart India Hackathon screening (reported).' },
            { year: '2026', title: 'Smart Kopargaon Hackathon & DIPEX 2026', detail: '~200 initial teams in Smart Kopargaon Hackathon; 355 teams at DIPEX 2026 regional exhibition; 16 teams qualified for Vishwakarma Awards Stage 3 (reported).' },
            { year: '2026', title: 'Tinkerers’ Lab Inauguration & Entrepreneurship Workshops', detail: 'Inaugurated 9 Feb 2026 with ₹38L Maker Bhavan Foundation 5-year grant; COIL Entrepreneurship, Beyond the Idea & IIT Madras GDC I-Incubate pathways.' },
            { year: '2024', title: 'Director – Projects & Fab Lab Instructor Appointment', detail: 'Expanded institutional project ecosystem, IIC 8.0, EDC, InventX, TechGium, and patent filing pipelines.' },
            { year: '2023', title: 'SLUGME Fab Design Contest & UNICEF Climate Action', detail: 'International SLUGME Best Design Award ($1,000) and Master Trainer for Maharashtra Youth for Climate Action.' },
            { year: '2020–2022', title: 'e-Yantra, AAKRUTI & SOLIDWORKS POTY Streak', detail: 'e-Yantra 1st Prize (2020), AAKRUTI Runner-Up (2020), SOLIDWORKS POTY International Awards (2020, 2022), Spark AR Hackathon sweep (2021).' }
        ];

        const el = document.getElementById('innovation-timeline');
        const pills = document.querySelectorAll('#innovation-year-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!el) return;

        function draw(yr) {
            const list = yr === 'all' ? events : events.filter(function (x) { return x.year === yr; });
            el.innerHTML = list.map(function (ev) {
                return '<div class="timeline-item card">' +
                    '<div class="meta-row"><span class="badge badge-gold">' + e(ev.year) + '</span></div>' +
                    '<h3>' + e(ev.title) + '</h3>' +
                    '<p>' + e(ev.detail) + '</p>' +
                    '</div>';
            }).join('');
        }
        draw('all');
        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                draw(pill.dataset.year || 'all');
            });
        });
    }

    function renderImpact(data) {
        const e = window.PortfolioApp.escapeHtml;
        const noteEl = document.getElementById('impact-reporting-note');
        if (noteEl) {
            noteEl.textContent = data.reportingNote + ' Last updated: ' + data.lastUpdated + '.';
        }

        function fillCards(id, items) {
            const el = document.getElementById(id);
            if (!el) return;
            el.innerHTML = items.map(function (m) {
                const cls = m.verified ? 'status-completed' : 'badge-gold';
                const lbl = m.verified ? 'Verified' : 'Subject to Verification';
                return '<div class="metric-card">' +
                    '<div class="meta-row"><span class="badge ' + cls + '">' + lbl + '</span></div>' +
                    '<div class="metric-value">' + e(m.value) + '</div>' +
                    '<div class="metric-label">' + e(m.label) + '</div>' +
                    '<div class="metric-meta">' + e(m.unit) + ' &bull; Period: ' + e(m.period) + '</div>' +
                    (m.note ? '<div class="metric-meta" style="font-style:italic;">' + e(m.note) + '</div>' : '') +
                    '</div>';
            }).join('');
        }

        fillCards('metrics-personal', data.personal || []);
        fillCards('metrics-mentoring', data.mentoring || []);
        fillCards('metrics-institutional', data.institutional || []);

        if (typeof Chart !== 'undefined' && data.charts) {
            const ctx1 = document.getElementById('chart-ecosystem');
            if (ctx1) {
                new Chart(ctx1, {
                    type: 'bar',
                    data: {
                        labels: data.charts.ecosystemTeams.labels,
                        datasets: [{
                            label: 'Participating / Qualified Teams (2026)',
                            data: data.charts.ecosystemTeams.values,
                            backgroundColor: ['#0d9488', '#163161', '#0284c7', '#d97706', '#059669'],
                            borderRadius: 6
                        }]
                    },
                    options: { responsive: true, plugins: { legend: { display: false } } }
                });
            }

            const ctx2 = document.getElementById('chart-research');
            if (ctx2) {
                new Chart(ctx2, {
                    type: 'doughnut',
                    data: {
                        labels: data.charts.researchDomains.labels,
                        datasets: [{
                            data: data.charts.researchDomains.values,
                            backgroundColor: ['#0f2347', '#0d9488', '#d97706', '#0284c7', '#64748b']
                        }]
                    },
                    options: { responsive: true }
                });
            }
        }
    }
})();
