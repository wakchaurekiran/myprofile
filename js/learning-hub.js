(function () {
    'use strict';

    const PROGRESS_KEY = 'knw-learning-progress-v1';

    document.addEventListener('DOMContentLoaded', function () {
        const App = window.PortfolioApp;

        Promise.all([
            App.fetchJSON('data/courses.json'),
            App.fetchJSON('data/digital-platforms.json')
        ]).then(function (res) {
            renderCourses(res[0].courses || []);
            renderPlatforms(res[1].platforms || []);
        }).catch(console.error);

        wireBeamSimulator();
    });

    function renderCourses(courses) {
        const grid = document.getElementById('courses-grid');
        const pills = document.querySelectorAll('#course-filters .filter-pill');
        const search = document.getElementById('course-search');
        const progressSummary = document.getElementById('progress-summary');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        let completed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
        let activeCat = 'all';

        function updateProgressBanner() {
            if (!progressSummary) return;
            progressSummary.textContent = 'Local Study Progress: ' + completed.length + ' / ' + courses.length + ' courses marked reviewed (saved locally in your browser).';
        }

        function draw() {
            const q = (search ? search.value : '').trim().toLowerCase();
            const list = courses.filter(function (c) {
                const matchC = activeCat === 'all' || c.category === activeCat;
                const blob = (c.title + ' ' + c.syllabus.join(' ') + ' ' + c.tools.join(' ')).toLowerCase();
                return matchC && (!q || blob.indexOf(q) !== -1);
            });

            grid.innerHTML = list.map(function (c) {
                const isDone = completed.indexOf(c.id) !== -1;
                const isExt = /^https?:/.test(c.resourceUrl);
                return '<article class="card card-accent-top">' +
                    '<div class="meta-row">' +
                    '<span class="badge">' + e(c.category) + '</span>' +
                    '<span class="badge badge-gold">' + e(c.status) + '</span>' +
                    (isDone ? '<span class="badge status-completed"><i class="fas fa-check"></i> Reviewed</span>' : '') +
                    '</div>' +
                    '<h3>' + e(c.title) + '</h3>' +
                    '<p><strong>Outcomes:</strong> ' + e(c.outcomes.join(' ')) + '</p>' +
                    '<div class="tag-list">' +
                    c.tools.map(function (t) { return '<span class="tag">' + e(t) + '</span>'; }).join('') +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:1rem;">' +
                    '<button type="button" class="btn btn-outline btn-sm view-syllabus-btn" data-id="' + e(c.id) + '">Syllabus &amp; Books</button>' +
                    (c.resourceUrl ? '<a class="btn btn-primary btn-sm" href="' + e(c.resourceUrl) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + '>' + e(c.resourceLabel) + ' <i class="fas fa-external-link-alt"></i></a>' : '') +
                    '<button type="button" class="btn btn-outline btn-sm toggle-done-btn" data-id="' + e(c.id) + '">' + (isDone ? 'Unmark' : 'Mark Reviewed') + '</button>' +
                    '</div>' +
                    '</article>';
            }).join('');

            grid.querySelectorAll('.view-syllabus-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const c = courses.find(function (x) { return x.id === btn.dataset.id; });
                    if (!c) return;
                    window.PortfolioApp.openModal(
                        c.title,
                        '<p><strong>Category:</strong> ' + e(c.category) + ' &bull; <strong>Status:</strong> ' + e(c.status) + '</p>' +
                        '<h4 style="margin-top:1rem;">Key Modules &amp; Syllabus</h4>' +
                        '<ul style="padding-left:1.25rem;margin-top:0.4rem;">' + c.syllabus.map(function (s) { return '<li>' + e(s) + '</li>'; }).join('') + '</ul>' +
                        '<h4 style="margin-top:1rem;">Learning Outcomes</h4>' +
                        '<p>' + e(c.outcomes.join(' ')) + '</p>' +
                        '<h4 style="margin-top:1rem;">Reference Books</h4>' +
                        '<ul style="padding-left:1.25rem;margin-top:0.4rem;">' + c.books.map(function (b) { return '<li>' + e(b) + '</li>'; }).join('') + '</ul>'
                    );
                });
            });

            grid.querySelectorAll('.toggle-done-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const id = btn.dataset.id;
                    const idx = completed.indexOf(id);
                    if (idx === -1) completed.push(id);
                    else completed.splice(idx, 1);
                    localStorage.setItem(PROGRESS_KEY, JSON.stringify(completed));
                    updateProgressBanner();
                    draw();
                });
            });
        }

        updateProgressBanner();
        draw();
        if (search) search.addEventListener('input', draw);
        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                activeCat = pill.dataset.cat || 'all';
                draw();
            });
        });
    }

    function renderPlatforms(platforms) {
        const grid = document.getElementById('edtech-grid');
        const e = window.PortfolioApp.escapeHtml;
        if (!grid) return;

        grid.innerHTML = platforms.map(function (p) {
            const isLive = p.status.indexOf('Live') !== -1;
            const isExt = /^https?:/.test(p.liveUrl);
            return '<article class="card ' + (isLive ? 'card-accent-top' : 'card-gold-top') + '">' +
                '<div class="meta-row">' +
                '<span class="badge ' + (isLive ? 'status-live' : 'status-proposed') + '">' + e(p.status) + '</span>' +
                '</div>' +
                '<h3>' + e(p.title) + '</h3>' +
                '<p>' + e(p.purpose) + '</p>' +
                '<p style="margin-top:0.45rem;font-size:0.86rem;"><strong>Problem Addressed:</strong> ' + e(p.problem) + '</p>' +
                '<p style="margin-top:0.45rem;font-size:0.86rem;"><strong>Impact:</strong> ' + e(p.impact) + '</p>' +
                '<div class="tag-list">' + p.stack.map(function (s) { return '<span class="tag">' + e(s) + '</span>'; }).join('') + '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.9rem;">' +
                (p.liveUrl ? '<a class="btn btn-primary btn-sm" href="' + e(p.liveUrl) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + '>Open Application <i class="fas fa-external-link-alt"></i></a>' : '') +
                (p.repoUrl ? '<a class="btn btn-outline btn-sm" href="' + e(p.repoUrl) + '" target="_blank" rel="noopener"><i class="fab fa-github"></i> Repository</a>' : '') +
                '</div>' +
                '</article>';
        }).join('');
    }

    function wireBeamSimulator() {
        const calcBtn = document.getElementById('sim-calc-btn');
        const out = document.getElementById('sim-output');
        if (!calcBtn || !out) return;

        function compute() {
            const P = parseFloat(document.getElementById('sim-load').value) || 0;
            const L = parseFloat(document.getElementById('sim-len').value) || 1;
            const b = parseFloat(document.getElementById('sim-b').value) || 10;
            const h = parseFloat(document.getElementById('sim-h').value) || 10;
            const E = (parseFloat(document.getElementById('sim-e').value) || 200) * 1e9; // GPa -> Pa

            const Lm = L / 1000;
            const bm = b / 1000;
            const hm = h / 1000;
            const I = (bm * Math.pow(hm, 3)) / 12;
            const maxMoment = (P * Lm) / 4; // N.m
            const maxStressMPa = ((maxMoment * (hm / 2)) / I) / 1e6;
            const maxDeflectionMm = ((P * Math.pow(Lm, 3)) / (48 * E * I)) * 1000;

            out.innerHTML =
                '<strong>Simply Supported Beam (Central Point Load):</strong><br>' +
                'Max Bending Moment: <strong>' + maxMoment.toFixed(2) + ' N&middot;m</strong> &bull; ' +
                'Max Bending Stress: <strong>' + maxStressMPa.toFixed(2) + ' MPa</strong> &bull; ' +
                'Mid-span Deflection: <strong>' + maxDeflectionMm.toFixed(3) + ' mm</strong>';
        }
        compute();
        calcBtn.addEventListener('click', compute);
    }
})();
