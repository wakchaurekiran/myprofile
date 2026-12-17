(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const App = window.PortfolioApp;

        Promise.all([
            App.fetchJSON('data/profile.json'),
            App.fetchJSON('data/leadership.json'),
            App.fetchJSON('data/impact-metrics.json')
        ]).then(function (results) {
            const profile = results[0];
            const leadership = results[1];
            const metrics = results[2];

            renderUpdates(profile.latestUpdates || []);
            renderCompetencies(profile.competencyAreas || []);
            renderMemberships(profile.memberships || []);
            renderTimeline(leadership);
            renderHomeMetrics(metrics);
        }).catch(function (err) {
            console.error(err);
        });

        wireContactSection();
    });

    function renderUpdates(updates) {
        const el = document.getElementById('latest-updates-grid');
        if (!el) return;
        const e = window.PortfolioApp.escapeHtml;
        el.innerHTML = updates.map(function (u) {
            const isExt = /^https?:/.test(u.link);
            return '<article class="card card-accent-top">' +
                '<div class="meta-row">' +
                '<span class="badge">' + e(u.category) + '</span>' +
                '<span class="badge badge-gold">' + e(u.date) + '</span>' +
                '<span class="badge badge-neutral">' + e(u.status) + '</span>' +
                '</div>' +
                '<h3>' + e(u.title) + '</h3>' +
                '<p>' + e(u.description) + '</p>' +
                '<div style="margin-top:0.85rem;">' +
                '<a class="btn btn-outline btn-sm" href="' + e(u.link) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + '>View Details <i class="fas fa-arrow-right"></i></a>' +
                '</div>' +
                '</article>';
        }).join('');
    }

    function renderCompetencies(areas) {
        const el = document.getElementById('competency-grid');
        if (!el) return;
        const e = window.PortfolioApp.escapeHtml;
        el.innerHTML = areas.map(function (area) {
            return '<article class="card card-gold-top">' +
                '<h3>' + e(area.category) + '</h3>' +
                '<p><strong>Verified Evidence:</strong> ' + e(area.evidence) + '</p>' +
                '<div class="tag-list">' +
                area.tools.map(function (t) { return '<span class="tag">' + e(t) + '</span>'; }).join('') +
                '</div>' +
                '</article>';
        }).join('');
    }

    function renderMemberships(memberships) {
        const el = document.getElementById('memberships-list');
        if (!el) return;
        const e = window.PortfolioApp.escapeHtml;
        el.innerHTML = memberships.map(function (m) {
            return '<div class="card">' +
                '<div class="meta-row"><span class="badge">' + e(m.since) + '</span></div>' +
                '<h3>' + e(m.role) + '</h3>' +
                '<p>' + e(m.body) + '</p>' +
                '</div>';
        }).join('');
    }

    function renderTimeline(leadership) {
        const el = document.getElementById('journey-timeline');
        if (!el) return;
        const e = window.PortfolioApp.escapeHtml;
        const edu = (leadership.education || []).map(function (item) {
            return '<div class="timeline-item card">' +
                '<div class="meta-row"><span class="badge badge-gold">' + e(item.period) + '</span><span class="badge">Academic Qualification</span></div>' +
                '<h3>' + e(item.degree) + '</h3>' +
                '<p><strong>' + e(item.institution) + '</strong></p>' +
                '<p>' + e(item.detail) + '</p>' +
                '</div>';
        }).join('');
        el.innerHTML = edu;
    }

    function renderHomeMetrics(metrics) {
        const el = document.getElementById('home-metrics-grid');
        if (!el) return;
        const e = window.PortfolioApp.escapeHtml;
        const selected = [
            metrics.personal[0],
            metrics.personal[1],
            metrics.personal[2],
            metrics.personal[3],
            metrics.mentoring[0],
            metrics.institutional[0],
            metrics.institutional[5],
            metrics.institutional[6]
        ].filter(Boolean);

        el.innerHTML = selected.map(function (m) {
            const statusClass = m.verified ? 'status-completed' : 'badge-gold';
            const statusLabel = m.verified ? 'Verified' : 'Reported (Pending Doc)';
            return '<div class="metric-card">' +
                '<div class="meta-row"><span class="badge ' + statusClass + '">' + statusLabel + '</span></div>' +
                '<div class="metric-value">' + e(m.value) + '</div>' +
                '<div class="metric-label">' + e(m.label) + '</div>' +
                '<div class="metric-meta">' + e(m.unit) + ' &bull; ' + e(m.period) + '</div>' +
                '</div>';
        }).join('');
    }

    function wireContactSection() {
        document.querySelectorAll('[data-copy]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const txt = btn.getAttribute('data-copy');
                navigator.clipboard.writeText(txt).then(function () {
                    window.PortfolioApp.showToast('Copied: ' + txt);
                });
            });
        });

        const form = document.getElementById('contact-form');
        if (!form) return;
        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            const name = document.getElementById('c-name').value.trim();
            const email = document.getElementById('c-email').value.trim();
            const topic = document.getElementById('c-topic').value.trim() || 'Academic / Innovation Collaboration';
            const msg = document.getElementById('c-message').value.trim();
            const status = document.getElementById('form-status');

            if (!name || !email || !msg) {
                status.className = 'form-status error';
                status.textContent = 'Please complete your name, email address, and message before composing.';
                return;
            }

            const bodyText = 'Name: ' + name + '\nReply Email: ' + email + '\n\n' + msg;
            const mailtoUrl = 'mailto:directorproject@sanjivani.edu.in?subject=' +
                encodeURIComponent('[Portfolio Inquiry] ' + topic) +
                '&body=' + encodeURIComponent(bodyText);

            status.className = 'form-status success';
            status.innerHTML = 'Opening your email app addressed to <strong>directorproject@sanjivani.edu.in</strong>. If it does not open automatically, use the copy button beside the email address.';
            window.location.href = mailtoUrl;
        });
    }
})();
