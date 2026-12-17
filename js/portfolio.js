(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const App = window.PortfolioApp;

        Promise.all([
            App.fetchJSON('data/maker-projects.json'),
            App.fetchJSON('data/awards.json'),
            App.fetchJSON('data/collaborations.json')
        ]).then(function (res) {
            renderCredentials(res[1].credentialsSection || {});
            renderMakerProjects(res[0].projects || []);
            renderRecognitions(res[1]);
            renderNptel(res[1].nptelPortal || {});
            renderGlobalMap(res[2].globalEngagement || []);
            renderCommunity(res[2].communityImpact || []);
            renderInsights(res[2].insights || {});
        }).catch(console.error);
    });

    function renderCredentials(cred) {
        const featEl = document.getElementById('credentials-featured-grid');
        const memEl = document.getElementById('credentials-memberships-grid');
        const e = window.PortfolioApp.escapeHtml;

        function cardHtml(item) {
            const hasImg = Boolean(item.certificateImage);
            return '<article class="card ' + (item.category === 'Award' || item.status ? 'card-gold-top' : 'card-accent-top') + '">' +
                '<div class="meta-row">' +
                '<span class="badge">' + e(item.category) + '</span>' +
                (item.status ? '<span class="badge status-completed">' + e(item.status) + '</span>' : '') +
                '</div>' +
                '<h3>' + e(item.title) + '</h3>' +
                '<p style="font-weight:600;color:var(--teal-700);font-size:0.88rem;margin-bottom:0.5rem;">' + e(item.institutionAndDate) + '</p>' +
                '<p>' + e(item.description) + '</p>' +
                (hasImg
                    ? '<div style="margin-top:0.9rem;"><button type="button" class="btn btn-outline btn-sm view-cert-btn" data-src="' + e(item.certificateImage) + '" data-alt="' + e(item.certificateAlt || item.title) + '" data-title="' + e(item.title) + '"><i class="fas fa-eye" aria-hidden="true"></i> View Certificate</button></div>'
                    : '') +
                '</article>';
        }

        if (featEl) {
            featEl.innerHTML = (cred.featuredEntries || []).map(cardHtml).join('');
        }
        if (memEl) {
            memEl.innerHTML = (cred.professionalMemberships || []).map(cardHtml).join('');
        }

        document.addEventListener('click', function (ev) {
            const btn = ev.target.closest('.view-cert-btn');
            if (!btn) return;
            const src = btn.dataset.src;
            const alt = btn.dataset.alt || btn.dataset.title;
            const title = btn.dataset.title || 'Certificate';
            window.PortfolioApp.openModal(
                title,
                '<figure style="text-align:center;">' +
                '<img src="' + e(src) + '" alt="' + e(alt) + '" style="max-width:100%;max-height:72vh;border-radius:0.5rem;border:1px solid var(--border-light);">' +
                '<figcaption style="margin-top:0.65rem;font-size:0.84rem;color:var(--text-muted);">' + e(alt) + '</figcaption>' +
                '</figure>'
            );
        });
    }

    function renderMakerProjects(projects) {
        const grid = document.getElementById('maker-grid');
        const pills = document.querySelectorAll('#maker-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        function draw(cat) {
            const list = cat === 'all' ? projects : projects.filter(function (p) { return p.category === cat; });
            grid.innerHTML = list.map(function (p) {
                const imgBlock = p.image
                    ? '<div style="height:130px;background:var(--bg-muted);border-radius:0.5rem;display:flex;align-items:center;justify-content:center;padding:0.75rem;margin-bottom:1rem;border:1px solid var(--border-light);">' +
                      '<img src="' + e(p.image) + '" alt="' + e(p.title) + '" loading="lazy" style="max-height:100%;max-width:100%;object-fit:contain;">' +
                      '</div>'
                    : '';
                return '<article class="card card-accent-top">' +
                    imgBlock +
                    '<div class="meta-row">' +
                    '<span class="badge">' + e(p.category) + '</span>' +
                    '<span class="badge badge-gold">' + e(p.status) + '</span>' +
                    '</div>' +
                    '<h3>' + e(p.title) + '</h3>' +
                    '<p>' + e(p.story.problem) + '</p>' +
                    '<p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem;"><strong>Validation Note:</strong> ' + e(p.limitations) + '</p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.9rem;">' +
                    '<button type="button" class="btn btn-primary btn-sm open-story-btn" data-id="' + e(p.id) + '">11-Stage Engineering Story</button>' +
                    (p.sourceUrl ? '<a class="btn btn-outline btn-sm" href="' + e(p.sourceUrl) + '" target="_blank" rel="noopener">Documentation <i class="fas fa-external-link-alt"></i></a>' : '') +
                    '</div>' +
                    '</article>';
            }).join('');

            grid.querySelectorAll('.open-story-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const p = projects.find(function (x) { return x.id === btn.dataset.id; });
                    if (!p) return;
                    const s = p.story;
                    const steps = [
                        ['1. Problem Identification', s.problem],
                        ['2. User Needs', s.needs],
                        ['3. Concept Development', s.concept],
                        ['4. Engineering Design', s.design],
                        ['5. CAD Modelling', s.cad],
                        ['6. Electronics & Embedded Systems', s.electronics],
                        ['7. Manufacturing', s.manufacturing],
                        ['8. Assembly', s.assembly],
                        ['9. Testing & Validation', s.testing],
                        ['10. Outcomes', s.outcomes],
                        ['11. Future Improvements', s.future]
                    ];
                    window.PortfolioApp.openModal(
                        p.title,
                        '<div class="meta-row"><span class="badge">' + e(p.category) + '</span><span class="badge badge-gold">' + e(p.status) + '</span></div>' +
                        '<ol style="padding-left:1.25rem;display:grid;gap:0.55rem;font-size:0.92rem;">' +
                        steps.map(function (st) { return '<li><strong>' + st[0] + ':</strong> ' + e(st[1]) + '</li>'; }).join('') +
                        '</ol>' +
                        '<p style="margin-top:1rem;font-size:0.84rem;color:var(--text-muted);"><strong>Limitations &amp; Status:</strong> ' + e(p.limitations) + '</p>'
                    );
                });
            });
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

    function renderRecognitions(data) {
        const e = window.PortfolioApp.escapeHtml;
        const awEl = document.getElementById('awards-grid');
        const pdEl = document.getElementById('pd-timeline');
        const certEl = document.getElementById('certs-grid');
        const certPills = document.querySelectorAll('#cert-cat-filters .filter-pill');

        if (awEl) {
            awEl.innerHTML = (data.awards || []).map(function (a) {
                return '<article class="card card-gold-top">' +
                    '<div class="meta-row"><span class="badge badge-gold">' + e(a.date) + '</span><span class="badge">' + e(a.category) + '</span></div>' +
                    '<h3>' + e(a.title) + '</h3>' +
                    '<p style="font-weight:600;color:var(--teal-700);margin-bottom:0.4rem;">' + e(a.issuer) + '</p>' +
                    '<p>' + e(a.description) + '</p>' +
                    '<p style="margin-top:0.45rem;font-size:0.85rem;"><strong>Impact:</strong> ' + e(a.impact) + '</p>' +
                    '<p style="margin-top:0.35rem;font-size:0.78rem;color:var(--text-muted);"><strong>Evidence:</strong> ' + e(a.evidence) + '</p>' +
                    '</article>';
            }).join('');
        }

        if (pdEl) {
            pdEl.innerHTML = (data.professionalDevelopment || []).map(function (pd) {
                return '<div class="timeline-item card">' +
                    '<div class="meta-row"><span class="badge badge-gold">' + e(pd.date) + '</span><span class="badge">' + e(pd.institution) + '</span></div>' +
                    '<h3>' + e(pd.title) + '</h3>' +
                    '<p>' + e(pd.description) + '</p>' +
                    '<p style="margin-top:0.4rem;font-size:0.86rem;"><strong>Impact:</strong> ' + e(pd.impact) + '</p>' +
                    (pd.sourceUrl ? '<div style="margin-top:0.75rem;"><a class="btn btn-outline btn-sm" href="' + e(pd.sourceUrl) + '" target="_blank" rel="noopener">Documentation <i class="fas fa-external-link-alt"></i></a></div>' : '') +
                    '</div>';
            }).join('');
        }

        if (certEl) {
            const certs = data.certifications || [];
            function drawCerts(cat) {
                const list = cat === 'all' ? certs : certs.filter(function (c) { return c.category === cat; });
                certEl.innerHTML = list.map(function (c) {
                    return '<article class="card">' +
                        '<div class="meta-row"><span class="badge">' + e(c.date) + '</span><span class="badge badge-neutral">' + e(c.category) + '</span></div>' +
                        '<h3>' + e(c.title) + '</h3>' +
                        '<p>' + e(c.issuer) + '</p>' +
                        (c.details ? '<p style="font-size:0.83rem;color:var(--text-secondary);margin-top:0.35rem;">' + e(c.details) + '</p>' : '') +
                        '<p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.35rem;">' + e(c.credentialId) + '</p>' +
                        (c.certificateImage
                            ? '<div style="margin-top:0.8rem;"><button type="button" class="btn btn-outline btn-sm view-cert-btn" data-src="' + e(c.certificateImage) + '" data-alt="' + e(c.certificateAlt || c.title) + '" data-title="' + e(c.title) + '"><i class="fas fa-eye" aria-hidden="true"></i> View Certificate</button></div>'
                            : '') +
                        '</article>';
                }).join('');
            }
            drawCerts('all');
            certPills.forEach(function (pill) {
                pill.addEventListener('click', function () {
                    certPills.forEach(function (p) { p.classList.remove('active'); });
                    pill.classList.add('active');
                    drawCerts(pill.dataset.cat || 'all');
                });
            });
        }
    }

    function renderNptel(nptel) {
        const sumEl = document.getElementById('nptel-summary');
        const gridEl = document.getElementById('nptel-grid');
        const pills = document.querySelectorAll('#nptel-filters .filter-pill');
        const e = window.PortfolioApp.escapeHtml;
        if (!gridEl) return;

        if (sumEl && nptel.summary) {
            sumEl.textContent = nptel.summary + ' (Verified ' + (nptel.lastVerified || '') + ')';
        }

        const passed = nptel.passedCourses || [];
        const enrolled = nptel.enrolledCourses || [];

        function draw(mode) {
            if (mode === 'enrolled') {
                gridEl.innerHTML = enrolled.map(function (c) {
                    return '<article class="card">' +
                        '<div class="meta-row">' +
                        '<span class="badge status-under-development">' + e(c.status) + '</span>' +
                        '<span class="badge badge-neutral">' + e(c.semester) + '</span>' +
                        '</div>' +
                        '<h3>' + e(c.title) + '</h3>' +
                        '<p style="font-size:0.84rem;color:var(--text-muted);">Course Code: <code>' + e(c.code) + '</code> &bull; NPTEL Continuing Education</p>' +
                        '</article>';
                }).join('');
                return;
            }

            let list = passed;
            if (mode === 'fdp') list = passed.filter(function (c) { return c.hasFdp; });
            if (mode === 'gold') list = passed.filter(function (c) { return c.medal === 'Elite + Gold'; });

            gridEl.innerHTML = list.map(function (c) {
                const isGold = c.medal === 'Elite + Gold';
                return '<article class="card ' + (isGold ? 'card-gold-top' : 'card-accent-top') + '">' +
                    '<div class="meta-row">' +
                    '<span class="badge ' + (isGold ? 'badge-gold' : 'status-completed') + '">' + e(c.medal) + ' &bull; ' + e(c.score) + '</span>' +
                    '<span class="badge badge-neutral">' + e(c.semester) + '</span>' +
                    '</div>' +
                    '<h3>' + e(c.title) + '</h3>' +
                    '<p style="font-size:0.85rem;"><strong>Course Code:</strong> <code>' + e(c.code) + '</code></p>' +
                    '<p style="font-size:0.84rem;color:var(--text-muted);">' + e(c.breakdown) + '</p>' +
                    '<div class="tag-list">' +
                    c.certificates.map(function (t) { return '<span class="tag">' + e(t) + '</span>'; }).join('') +
                    '</div>' +
                    '</article>';
            }).join('');
        }

        draw('certified');
        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                draw(pill.dataset.nptel || 'certified');
            });
        });
    }

    function renderGlobalMap(locations) {
        const listEl = document.getElementById('global-list');
        const e = window.PortfolioApp.escapeHtml;

        if (listEl) {
            listEl.innerHTML = locations.map(function (loc) {
                return '<article class="card">' +
                    '<div class="meta-row"><span class="badge">' + e(loc.country) + '</span><span class="badge badge-gold">' + e(loc.type) + '</span></div>' +
                    '<h3>' + e(loc.name) + '</h3>' +
                    '<p>' + e(loc.detail) + '</p>' +
                    '</article>';
            }).join('');
        }

        const mapDiv = document.getElementById('global-map');
        if (mapDiv && typeof L !== 'undefined') {
            const map = L.map('global-map').setView([20, 25], 2);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(map);

            locations.forEach(function (loc) {
                L.marker([loc.lat, loc.lng]).addTo(map)
                    .bindPopup('<strong>' + e(loc.name) + '</strong><br><em>' + e(loc.type) + '</em><br>' + e(loc.detail));
            });
        }
    }

    function renderCommunity(items) {
        const el = document.getElementById('community-grid');
        const e = window.PortfolioApp.escapeHtml;
        if (!el) return;
        el.innerHTML = items.map(function (c) {
            return '<article class="card card-accent-top">' +
                '<h3>' + e(c.title) + '</h3>' +
                '<p><strong>Beneficiaries:</strong> ' + e(c.beneficiaries) + '</p>' +
                '<p style="margin-top:0.4rem;"><strong>Objective:</strong> ' + e(c.objective) + '</p>' +
                '<p style="margin-top:0.4rem;"><strong>Outcomes:</strong> ' + e(c.outcomes) + '</p>' +
                '<div class="tag-list">' + c.sdgs.map(function (s) { return '<span class="tag">' + e(s) + '</span>'; }).join('') + '</div>' +
                '</article>';
        }).join('');
    }

    function renderInsights(insights) {
        const catsEl = document.getElementById('insight-categories');
        const policyEl = document.getElementById('insight-policy');
        const postsEl = document.getElementById('insight-posts');
        const e = window.PortfolioApp.escapeHtml;

        if (policyEl && insights.editorialPolicy) {
            policyEl.textContent = insights.editorialPolicy;
        }
        if (catsEl && insights.categories) {
            catsEl.innerHTML = insights.categories.map(function (cat) {
                return '<span class="filter-pill">' + e(cat) + '</span>';
            }).join('');
        }
        if (postsEl) {
            const posts = insights.posts || [];
            if (!posts.length) {
                postsEl.innerHTML = '<div class="card card-gold-top">' +
                    '<h3>Editorial Pipeline Ready</h3>' +
                    '<p>This JSON-backed Insights section supports category filtering, reading time, search, and scholarly citations. Authored articles will appear here only after explicit review and approval by Dr. Kiran Wakchaure.</p>' +
                    '</div>';
            }
        }
    }
})();
