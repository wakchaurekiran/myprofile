(function () {
    'use strict';

    const THEME_KEY = 'knw-theme';
    const root = document.documentElement;
    root.setAttribute('data-theme', localStorage.getItem(THEME_KEY) || 'light');

    window.PortfolioApp = {
        escapeHtml: function (str) {
            return String(str == null ? '' : str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },
        fetchJSON: function (path) {
            return fetch(path, { cache: 'no-cache' }).then(function (res) {
                if (!res.ok) throw new Error('Failed to load ' + path);
                return res.json();
            });
        },
        showToast: function (msg) {
            let toast = document.getElementById('site-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'site-toast';
                toast.className = 'toast';
                document.body.appendChild(toast);
            }
            toast.textContent = msg;
            toast.classList.add('show');
            clearTimeout(toast._t);
            toast._t = setTimeout(function () {
                toast.classList.remove('show');
            }, 2600);
        },
        openModal: function (title, bodyHtml) {
            let modal = document.getElementById('site-modal');
            if (!modal) return;
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-body').innerHTML = bodyHtml;
            modal.classList.add('open');
        },
        closeModal: function () {
            const modal = document.getElementById('site-modal');
            if (modal) modal.classList.remove('open');
        }
    };

    function renderHeader() {
        const host = document.getElementById('site-header');
        if (!host) return;
        const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

        host.innerHTML =
            '<a class="skip-link" href="#main-content">Skip to main content</a>' +
            '<header class="site-header">' +
            '  <div class="container nav-bar">' +
            '    <a class="brand-link" href="index.html">' +
            '      <span class="brand-logo-wrap"><img src="sanjivani_university_logo.png" alt="Sanjivani University"></span>' +
            '      <span class="brand-text"><strong>Dr. Kiran N. Wakchaure</strong><span>Associate Professor &amp; Director – Projects</span></span>' +
            '    </a>' +
            '    <ul class="nav-menu" id="primary-nav">' +
            '      <li class="nav-item"><a class="nav-link' + (page === 'index.html' || page === '' ? ' active' : '') + '" href="index.html">Home</a></li>' +
            '      <li class="nav-item">' +
            '        <button type="button" class="dropdown-toggle" aria-expanded="false">About &amp; Leadership <i class="fas fa-chevron-down" aria-hidden="true"></i></button>' +
            '        <ul class="dropdown-menu">' +
            '          <li><a href="index.html#about"><i class="fas fa-user"></i> About &amp; Philosophy</a></li>' +
            '          <li><a href="leadership.html#roles"><i class="fas fa-sitemap"></i> Academic Leadership</a></li>' +
            '          <li><a href="leadership.html#labs"><i class="fas fa-flask"></i> Institutional Labs (10)</a></li>' +
            '          <li><a href="leadership.html#innovation"><i class="fas fa-rocket"></i> Innovation Ecosystem</a></li>' +
            '          <li><a href="leadership.html#impact"><i class="fas fa-chart-bar"></i> Impact Dashboard</a></li>' +
            '        </ul>' +
            '      </li>' +
            '      <li class="nav-item">' +
            '        <button type="button" class="dropdown-toggle" aria-expanded="false">Research &amp; IP <i class="fas fa-chevron-down" aria-hidden="true"></i></button>' +
            '        <ul class="dropdown-menu">' +
            '          <li><a href="research.html#publications"><i class="fas fa-book"></i> Research &amp; Publications</a></li>' +
            '          <li><a href="research.html#patents"><i class="fas fa-certificate"></i> Patents &amp; Designs</a></li>' +
            '          <li><a href="research.html#student-success"><i class="fas fa-trophy"></i> Student Success Stories</a></li>' +
            '        </ul>' +
            '      </li>' +
            '      <li class="nav-item">' +
            '        <button type="button" class="dropdown-toggle" aria-expanded="false">Learning &amp; Maker Hub <i class="fas fa-chevron-down" aria-hidden="true"></i></button>' +
            '        <ul class="dropdown-menu">' +
            '          <li><a href="learning-hub.html#courses"><i class="fas fa-graduation-cap"></i> Engineering Learning Hub</a></li>' +
            '          <li><a href="learning-hub.html#edtech"><i class="fas fa-laptop-code"></i> EdTech &amp; Digital Apps</a></li>' +
            '          <li><a href="Design_Thinking.HTML"><i class="fas fa-lightbulb"></i> Design Thinking Workbench</a></li>' +
            '          <li><a href="portfolio.html#maker"><i class="fas fa-cogs"></i> Engineering &amp; Maker Portfolio</a></li>' +
            '        </ul>' +
            '      </li>' +
            '      <li class="nav-item">' +
            '        <button type="button" class="dropdown-toggle" aria-expanded="false">Impact &amp; Global <i class="fas fa-chevron-down" aria-hidden="true"></i></button>' +
            '        <ul class="dropdown-menu">' +
            '          <li><a href="portfolio.html#credentials"><i class="fas fa-medal"></i> Credentials &amp; Awards</a></li>' +
            '          <li><a href="portfolio.html#recognitions"><i class="fas fa-award"></i> Honours &amp; Recognitions</a></li>' +
            '          <li><a href="portfolio.html#global"><i class="fas fa-globe"></i> Global Engagement</a></li>' +
            '          <li><a href="portfolio.html#community"><i class="fas fa-hands-helping"></i> Community &amp; UBA</a></li>' +
            '          <li><a href="portfolio.html#insights"><i class="fas fa-pen-nib"></i> Insights &amp; Blog</a></li>' +
            '        </ul>' +
            '      </li>' +
            '      <li class="nav-item"><a class="nav-link' + (page === 'portfolio.html' ? ' active' : '') + '" href="portfolio.html#credentials">Credentials</a></li>' +
            '      <li class="nav-item"><a class="nav-link" href="index.html#contacts">Contact</a></li>' +
            '    </ul>' +
            '    <div class="nav-actions">' +
            '      <button type="button" id="theme-toggle" class="theme-btn" aria-pressed="false"></button>' +
            '      <button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-label="Toggle navigation" aria-expanded="false"><i class="fas fa-bars"></i></button>' +
            '    </div>' +
            '  </div>' +
            '</header>';

        syncThemeButton();
        wireNavigationEvents();
    }

    function renderFooter() {
        const host = document.getElementById('site-footer');
        if (!host) return;
        host.innerHTML =
            '<footer class="site-footer">' +
            '  <div class="container">' +
            '    <div class="footer-grid">' +
            '      <div>' +
            '        <h4>Dr. Kiran N. Wakchaure</h4>' +
            '        <p style="font-size:0.88rem;">Associate Professor &amp; Director – Projects, Sanjivani University, Kopargaon, Maharashtra, India.</p>' +
            '        <p style="font-size:0.82rem;color:#99f6e4;margin-top:0.5rem;"><em>"Visionary. Methodical. Empathetic."</em></p>' +
            '      </div>' +
            '      <div>' +
            '        <h4>Portfolio Sections</h4>' +
            '        <ul>' +
            '          <li><a href="leadership.html">Academic Leadership &amp; Labs</a></li>' +
            '          <li><a href="research.html">Research, Patents &amp; Student Success</a></li>' +
            '          <li><a href="learning-hub.html">Engineering Learning Hub &amp; EdTech</a></li>' +
            '          <li><a href="portfolio.html">Maker Portfolio, Recognitions &amp; Global</a></li>' +
            '          <li><a href="Design_Thinking.HTML">Design Thinking Interactive Lab</a></li>' +
            '        </ul>' +
            '      </div>' +
            '      <div>' +
            '        <h4>Verified Profiles</h4>' +
            '        <ul>' +
            '          <li><a href="https://www.linkedin.com/in/dr-kiran-wakchaure/" target="_blank" rel="noopener">LinkedIn</a></li>' +
            '          <li><a href="https://scholar.google.com/citations?hl=en&user=DdO3ybQAAAAJ&view_op=list_works&sortby=pubdate" target="_blank" rel="noopener">Google Scholar</a></li>' +
            '          <li><a href="https://orcid.org/0000-0002-4275-0681" target="_blank" rel="noopener">ORCID (0000-0002-4275-0681)</a></li>' +
            '          <li><a href="https://github.com/wakchaurekiran" target="_blank" rel="noopener">GitHub (@wakchaurekiran)</a></li>' +
            '          <li><a href="https://fabacademy.org/2022/labs/vigyanashram/students/kiran-wakchaure/index.html" target="_blank" rel="noopener">Fab Academy Archive</a></li>' +
            '        </ul>' +
            '      </div>' +
            '    </div>' +
            '    <div class="footer-bottom">' +
            '      <span>&copy; <span id="current-year">2026</span> Dr. Kiran N. Wakchaure. GitHub Pages Portfolio.</span>' +
            '      <span>Data-driven &bull; WCAG 2.2 AA &amp; SEO Ready</span>' +
            '    </div>' +
            '  </div>' +
            '</footer>' +
            '<button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top"><i class="fas fa-arrow-up"></i></button>' +
            '<div id="site-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
            '  <div class="modal-card">' +
            '    <button type="button" id="modal-close" class="modal-close" aria-label="Close modal">&times;</button>' +
            '    <h2 id="modal-title" style="color:var(--navy-900);margin-bottom:0.85rem;"></h2>' +
            '    <div id="modal-body"></div>' +
            '  </div>' +
            '</div>';

        const yEl = document.getElementById('current-year');
        if (yEl) yEl.textContent = new Date().getFullYear();

        const modalClose = document.getElementById('modal-close');
        const modal = document.getElementById('site-modal');
        if (modalClose) modalClose.addEventListener('click', window.PortfolioApp.closeModal);
        if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) window.PortfolioApp.closeModal(); });

        const topBtn = document.getElementById('back-to-top');
        if (topBtn) {
            window.addEventListener('scroll', function () {
                topBtn.style.display = window.scrollY > 260 ? 'flex' : 'none';
            }, { passive: true });
            topBtn.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    function syncThemeButton() {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        btn.innerHTML = isDark
            ? '<i class="fas fa-sun" aria-hidden="true"></i> Light'
            : '<i class="fas fa-moon" aria-hidden="true"></i> Dark';
        btn.setAttribute('aria-pressed', String(isDark));
    }

    function wireNavigationEvents() {
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function () {
                const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                root.setAttribute('data-theme', next);
                localStorage.setItem(THEME_KEY, next);
                syncThemeButton();
                window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
            });
        }

        const mobileBtn = document.getElementById('mobile-menu-btn');
        const navMenu = document.getElementById('primary-nav');
        if (mobileBtn && navMenu) {
            mobileBtn.addEventListener('click', function () {
                const open = navMenu.classList.toggle('open');
                mobileBtn.setAttribute('aria-expanded', String(open));
            });
        }

        document.querySelectorAll('.dropdown-toggle').forEach(function (toggle) {
            toggle.addEventListener('click', function (e) {
                e.stopPropagation();
                const parent = toggle.closest('.nav-item');
                const isOpen = parent.classList.toggle('open');
                toggle.setAttribute('aria-expanded', String(isOpen));
                document.querySelectorAll('.nav-item').forEach(function (other) {
                    if (other !== parent) {
                        other.classList.remove('open');
                        const t = other.querySelector('.dropdown-toggle');
                        if (t) t.setAttribute('aria-expanded', 'false');
                    }
                });
            });
        });

        document.addEventListener('click', function () {
            document.querySelectorAll('.nav-item.open').forEach(function (item) {
                item.classList.remove('open');
                const t = item.querySelector('.dropdown-toggle');
                if (t) t.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                window.PortfolioApp.closeModal();
                document.querySelectorAll('.nav-item.open').forEach(function (item) {
                    item.classList.remove('open');
                });
                if (navMenu) navMenu.classList.remove('open');
            }
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        renderHeader();
        renderFooter();
    });
})();
