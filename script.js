(function () {
    'use strict';

    /* ================= THEME PERSISTENCE (ALL PAGES) ================= */
    const THEME_KEY = 'knw-theme';
    const root = document.documentElement;
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    root.setAttribute('data-theme', savedTheme);

    function syncThemeButton() {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        btn.innerHTML = isDark
            ? '<i class="fas fa-sun"></i> Light Mode'
            : '<i class="fas fa-moon"></i> Dark Mode';
        btn.setAttribute('aria-pressed', String(isDark));
    }

    document.addEventListener('DOMContentLoaded', function () {
        syncThemeButton();

        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', function () {
                const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                root.setAttribute('data-theme', next);
                localStorage.setItem(THEME_KEY, next);
                syncThemeButton();
            });
        }

        /* ================= FOOTER YEAR ================= */
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }

        /* ================= MOBILE SIDEBAR & TOP BUTTON ================= */
        const menuBtn = document.getElementById('menu');
        const headerEl = document.querySelector('header');
        const topBtn = document.querySelector('.top');

        if (menuBtn && headerEl) {
            menuBtn.addEventListener('click', function () {
                menuBtn.classList.toggle('fa-times');
                headerEl.classList.toggle('toggle');
            });

            document.querySelectorAll('header .navbar a').forEach(function (link) {
                link.addEventListener('click', function () {
                    menuBtn.classList.remove('fa-times');
                    headerEl.classList.remove('toggle');
                });
            });
        }

        function handleScroll() {
            if (topBtn) {
                topBtn.style.display = window.scrollY > 180 ? 'flex' : 'none';
            }
            updateScrollSpy();
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        /* ================= SMOOTH SCROLL FOR SAME-PAGE HASH LINKS ================= */
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                const targetId = anchor.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        /* ================= TYPED.JS & AOS (HOME PAGE) ================= */
        if (document.querySelector('.typing-text') && typeof Typed !== 'undefined') {
            new Typed('.typing-text', {
                strings: ['a Teacher', 'a Maker', 'an Innovator', 'a Researcher'],
                typeSpeed: 95,
                backSpeed: 45,
                backDelay: 1400,
                loop: true
            });
        }

        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 850, once: true, offset: 60 });
        }

        /* ================= ANIMATED STAT COUNTERS ================= */
        const counters = document.querySelectorAll('.counter-num');
        if (counters.length) {
            const animateCounter = function (el) {
                if (el.dataset.animated) return;
                el.dataset.animated = '1';
                const target = parseInt(el.dataset.target || '0', 10);
                const suffix = el.dataset.suffix || '';
                const pad = el.dataset.pad ? parseInt(el.dataset.pad, 10) : 0;
                const duration = 1100;
                const start = performance.now();

                function step(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const val = Math.floor(progress * target);
                    const text = pad ? String(val).padStart(pad, '0') : String(val);
                    el.textContent = text + suffix;
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        const finalStr = pad ? String(target).padStart(pad, '0') : String(target);
                        el.textContent = finalStr + suffix;
                    }
                }
                requestAnimationFrame(step);
            };

            if ('IntersectionObserver' in window) {
                const counterObs = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                        }
                    });
                }, { threshold: 0.35 });
                counters.forEach(function (c) { counterObs.observe(c); });
            } else {
                counters.forEach(animateCounter);
            }
        }

        /* ================= SKILL BARS & FILTERING ================= */
        const skillFills = document.querySelectorAll('.skill-fill');
        if (skillFills.length) {
            const fillSkill = function (el) {
                el.style.width = (el.dataset.level || '0') + '%';
            };
            if ('IntersectionObserver' in window) {
                const skillObs = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            fillSkill(entry.target);
                        }
                    });
                }, { threshold: 0.25 });
                skillFills.forEach(function (s) { skillObs.observe(s); });
            } else {
                skillFills.forEach(fillSkill);
            }
        }

        setupFilterGroup('#skill-filters', '.skill-item');
        setupFilterGroup('#achievement-filters', '.achievement-card');
        setupFilterGroup('#cert-filters', '.cert-item-card');
        setupFilterGroup('#patent-filters', '.patent-card');

        /* ================= STUDY MATERIAL SEARCH & FILTER ================= */
        const noteSearch = document.getElementById('notes-search');
        const noteFilterBtns = document.querySelectorAll('#notes-filters .filter-btn');
        const noteCards = document.querySelectorAll('#projects .box-container .box');
        let activeNoteCat = 'all';

        function filterNotes() {
            const q = (noteSearch ? noteSearch.value : '').trim().toLowerCase();
            noteCards.forEach(function (card) {
                const cat = card.dataset.category || 'all';
                const text = card.textContent.toLowerCase();
                const matchCat = activeNoteCat === 'all' || cat === activeNoteCat;
                const matchQuery = !q || text.indexOf(q) !== -1;
                card.classList.toggle('hidden', !(matchCat && matchQuery));
            });
        }

        if (noteSearch) {
            noteSearch.addEventListener('input', filterNotes);
        }
        noteFilterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                noteFilterBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                activeNoteCat = btn.dataset.filter || 'all';
                filterNotes();
            });
        });

        /* ================= MODAL & LIGHTBOX ================= */
        const modal = document.getElementById('site-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        const modalClose = document.getElementById('modal-close');

        window.openSiteModal = function (title, htmlContent) {
            if (!modal) return;
            modalTitle.textContent = title;
            modalBody.innerHTML = htmlContent;
            modal.classList.add('open');
        };

        function closeSiteModal() {
            if (modal) modal.classList.remove('open');
        }

        if (modalClose) modalClose.addEventListener('click', closeSiteModal);
        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) closeSiteModal();
            });
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeSiteModal();
                if (menuBtn && headerEl) {
                    menuBtn.classList.remove('fa-times');
                    headerEl.classList.remove('toggle');
                }
            }
        });

        // Clickable SolidWorks certification badges
        document.querySelectorAll('.cert-badge-card').forEach(function (card) {
            card.addEventListener('click', function () {
                const img = card.querySelector('img');
                const title = card.dataset.title || (img ? img.alt : 'Certification');
                const desc = card.dataset.desc || '';
                openSiteModal(
                    title,
                    '<div style="text-align:center;">' +
                    '<img src="' + img.getAttribute('src') + '" alt="' + title + '" style="max-width:100%;max-height:36rem;border-radius:1rem;margin-bottom:1.5rem;">' +
                    '<p style="font-size:1.55rem;">' + desc + '</p>' +
                    '</div>'
                );
            });
        });

        // CAD/CAM interactive notes modal
        const cadCamCard = document.getElementById('cadcam-card');
        if (cadCamCard) {
            cadCamCard.addEventListener('click', function (e) {
                e.preventDefault();
                openSiteModal(
                    'CAD / CAM Course Resources',
                    '<p style="font-size:1.55rem;margin-bottom:1.4rem;">Key modules covered in CAD/CAM & Digital Manufacturing:</p>' +
                    '<ul style="padding-left:2rem;font-size:1.5rem;margin-bottom:1.8rem;">' +
                    '<li>Parametric 3D Part & Assembly Modelling (SOLIDWORKS & Fusion 360)</li>' +
                    '<li>Geometric Dimensioning & Tolerancing (GD&T) and Engineering Drawings</li>' +
                    '<li>CNC Toolpath Generation (2.5-Axis & 3-Axis Milling / Turning)</li>' +
                    '<li>Rapid Prototyping, Laser Cutting & Additive Manufacturing Integration</li>' +
                    '</ul>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:1rem;">' +
                    '<a class="btn btn-sm" href="https://www.slideshare.net/kiran_wakchaure" target="_blank" rel="noopener"><i class="fas fa-file-powerpoint"></i> View SlideShare Decks</a>' +
                    '<a class="btn btn-outline btn-sm" href="Design_Thinking.HTML"><i class="fas fa-lightbulb"></i> Open Design Thinking Lab</a>' +
                    '</div>'
                );
            });
        }

        // Design Thinking Gallery Lightbox
        document.querySelectorAll('.dt-gallery img').forEach(function (img) {
            img.addEventListener('click', function () {
                openSiteModal(
                    img.alt || 'Course Visual',
                    '<div style="text-align:center;"><img src="' + img.getAttribute('src') + '" alt="' + (img.alt || '') + '" style="max-width:100%;max-height:70vh;border-radius:1rem;"></div>'
                );
            });
        });

        /* ================= COPY TO CLIPBOARD ================= */
        document.querySelectorAll('.copy-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const value = btn.dataset.copy || '';
                if (!value) return;
                navigator.clipboard.writeText(value).then(function () {
                    showToast('Copied: ' + value);
                }).catch(function () {
                    showToast('Unable to copy automatically.');
                });
            });
        });

        /* ================= CONTACT FORM (EMAILJS) ================= */
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const statusEl = document.getElementById('form-status');
                const submitBtn = document.getElementById('contact-submit-btn');

                const sendername = document.getElementById('sendername').value.trim();
                const replyto = document.getElementById('reply_to').value.trim();
                const phone = document.getElementById('phone').value.trim();
                const subject = document.getElementById('subject').value.trim();
                const message = document.getElementById('message').value.trim();

                if (!sendername || !replyto || !message) {
                    setFormStatus(statusEl, 'Please fill in your name, email, and message.', 'error');
                    return;
                }

                if (typeof emailjs === 'undefined') {
                    setFormStatus(statusEl, 'Email service could not load. Please email directly.', 'error');
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

                emailjs.init('SKKPxmDjFmtmGOZu4');
                emailjs.send('service_a32bnzv', 'template_spk0j1m', {
                    sendername: sendername,
                    phone: phone,
                    subject: subject || 'Portfolio Inquiry',
                    replyto: replyto,
                    message: message
                }).then(function () {
                    setFormStatus(statusEl, 'Message sent successfully! Thank you for reaching out.', 'success');
                    showToast('Email sent successfully!');
                    contactForm.reset();
                }).catch(function () {
                    setFormStatus(statusEl, 'Could not send via EmailJS right now. Please use email or WhatsApp.', 'error');
                }).finally(function () {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
                });
            });
        }

        /* ================= DESIGN THINKING INTERACTIVE LAB ================= */
        initDesignThinkingLab();
    });

    function setupFilterGroup(containerSelector, itemSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        const buttons = container.querySelectorAll('.filter-btn');
        const items = document.querySelectorAll(itemSelector);
        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                buttons.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                const filter = btn.dataset.filter || 'all';
                items.forEach(function (item) {
                    const cat = item.dataset.category || '';
                    const show = filter === 'all' || cat.split(',').indexOf(filter) !== -1;
                    item.classList.toggle('hidden', !show);
                });
            });
        });
    }

    function updateScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        if (!sections.length) return;
        let currentId = '';
        const scrollPos = window.scrollY + 200;
        sections.forEach(function (sec) {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                currentId = sec.id;
            }
        });
        if (!currentId) return;
        document.querySelectorAll('header .navbar a[href^="#"]').forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
        });
    }

    function setFormStatus(el, msg, type) {
        if (!el) return;
        el.textContent = msg;
        el.className = 'form-status ' + type;
    }

    window.showToast = function (msg) {
        let toast = document.getElementById('site-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'site-toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2600);
    };

    /* ================= DESIGN THINKING WORKBENCH ================= */
    function initDesignThinkingLab() {
        const workbench = document.getElementById('dt-workbench');
        if (!workbench) return;

        // 1. Syllabus Experiment Search
        const expSearch = document.getElementById('exp-search');
        const expItems = document.querySelectorAll('#experiments-list li');
        if (expSearch && expItems.length) {
            expSearch.addEventListener('input', function () {
                const q = expSearch.value.trim().toLowerCase();
                expItems.forEach(function (li) {
                    li.style.display = !q || li.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
                });
            });
        }

        // 2. Stage Tabs
        const tabs = workbench.querySelectorAll('.stage-tab');
        const panels = workbench.querySelectorAll('.stage-panel');
        function activateStage(stage) {
            tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.stage === stage); });
            panels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + stage); });
        }
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                activateStage(tab.dataset.stage);
            });
        });

        // Allow top dropdown/nav links to jump to & open the corresponding stage tab
        document.querySelectorAll('[data-jump-stage]').forEach(function (link) {
            link.addEventListener('click', function () {
                activateStage(link.dataset.jumpStage);
            });
        });

        // 3. Empathy Map Builder
        const EMPATHY_KEY = 'dt-empathy-map-v1';
        let empathyData = JSON.parse(localStorage.getItem(EMPATHY_KEY) || 'null') || {
            says: ['"I spend too much time sorting parts manually"'],
            thinks: ['Needs a faster, error-free inspection flow'],
            does: ['Checks each part twice with vernier calipers'],
            feels: ['Fatigued during repetitive shifts']
        };

        function renderEmpathy() {
            ['says', 'thinks', 'does', 'feels'].forEach(function (quad) {
                const listEl = document.getElementById('empathy-' + quad);
                if (!listEl) return;
                listEl.innerHTML = '';
                empathyData[quad].forEach(function (text, idx) {
                    const chip = document.createElement('span');
                    chip.className = 'sticky-note';
                    chip.textContent = text + ' ';
                    const rm = document.createElement('button');
                    rm.type = 'button';
                    rm.textContent = '×';
                    rm.title = 'Remove note';
                    rm.addEventListener('click', function () {
                        empathyData[quad].splice(idx, 1);
                        localStorage.setItem(EMPATHY_KEY, JSON.stringify(empathyData));
                        renderEmpathy();
                    });
                    chip.appendChild(rm);
                    listEl.appendChild(chip);
                });
            });
        }
        renderEmpathy();

        const addEmpathyBtn = document.getElementById('add-empathy-btn');
        if (addEmpathyBtn) {
            addEmpathyBtn.addEventListener('click', function () {
                const quad = document.getElementById('empathy-quad-select').value;
                const input = document.getElementById('empathy-note-input');
                const val = input.value.trim();
                if (!val) return;
                empathyData[quad].push(val);
                localStorage.setItem(EMPATHY_KEY, JSON.stringify(empathyData));
                input.value = '';
                renderEmpathy();
            });
        }

        // 4. Define: Problem Statement & HMW Generator
        const genDefineBtn = document.getElementById('generate-define-btn');
        if (genDefineBtn) {
            genDefineBtn.addEventListener('click', function () {
                const user = document.getElementById('def-user').value.trim() || 'engineering students';
                const need = document.getElementById('def-need').value.trim() || 'a hands-on way to validate prototypes quickly';
                const insight = document.getElementById('def-insight').value.trim() || 'early testing prevents costly rework later';
                const out = document.getElementById('define-output');
                out.innerHTML =
                    '<strong>Point-of-View (POV) Statement:</strong><br>' +
                    '<em>' + escapeHtml(user) + '</em> needs <em>' + escapeHtml(need) + '</em> because <em>' + escapeHtml(insight) + '</em>.' +
                    '<br><br><strong>How Might We (HMW) Questions:</strong>' +
                    '<ul style="margin-top:0.6rem;padding-left:2rem;">' +
                    '<li>How might we help ' + escapeHtml(user) + ' achieve ' + escapeHtml(need) + ' in half the time?</li>' +
                    '<li>How might we turn the insight ("' + escapeHtml(insight) + '") into a low-cost prototype?</li>' +
                    '</ul>';
            });
        }

        // 5. Ideate: SCAMPER Prompt + Idea Board
        const scamperPrompts = {
            S: 'Substitute: What material, component, or step can be replaced with something simpler or greener?',
            C: 'Combine: What two features or tools can you merge into one compact solution?',
            A: 'Adapt: How has nature or another industry solved a similar challenge?',
            M: 'Modify: What if you made it 10x smaller, modular, or automated?',
            P: 'Put to another use: Who else could benefit from this device or workflow?',
            E: 'Eliminate: Which parts or steps add complexity without user value?',
            R: 'Reverse: What happens if you flip the order of steps or the user role?'
        };
        const scamperSelect = document.getElementById('scamper-select');
        const scamperHint = document.getElementById('scamper-hint');
        if (scamperSelect && scamperHint) {
            scamperSelect.addEventListener('change', function () {
                scamperHint.textContent = scamperPrompts[scamperSelect.value] || '';
            });
        }

        const IDEAS_KEY = 'dt-ideate-board-v1';
        let ideas = JSON.parse(localStorage.getItem(IDEAS_KEY) || 'null') || [
            { text: 'Modular snap-fit 3D printed sensor mount for lab testing', tag: 'Combine', votes: 4 },
            { text: 'QR-coded AR overlay guiding assembly steps in Idea Lab', tag: 'Adapt', votes: 3 }
        ];

        function renderIdeas() {
            const list = document.getElementById('ideas-list');
            if (!list) return;
            list.innerHTML = '';
            ideas.slice().sort(function (a, b) { return b.votes - a.votes; }).forEach(function (idea) {
                const origIdx = ideas.indexOf(idea);
                const row = document.createElement('div');
                row.className = 'idea-card';
                row.innerHTML =
                    '<div><strong>[' + escapeHtml(idea.tag) + ']</strong> ' + escapeHtml(idea.text) + '</div>' +
                    '<div style="display:flex;gap:0.8rem;align-items:center;">' +
                    '<button type="button" class="btn btn-sm upvote-idea"><i class="fas fa-thumbs-up"></i> ' + idea.votes + '</button>' +
                    '<button type="button" class="btn btn-outline btn-sm del-idea" title="Delete"><i class="fas fa-trash"></i></button>' +
                    '</div>';
                row.querySelector('.upvote-idea').addEventListener('click', function () {
                    ideas[origIdx].votes += 1;
                    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
                    renderIdeas();
                });
                row.querySelector('.del-idea').addEventListener('click', function () {
                    ideas.splice(origIdx, 1);
                    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
                    renderIdeas();
                });
                list.appendChild(row);
            });
        }
        renderIdeas();

        const addIdeaBtn = document.getElementById('add-idea-btn');
        if (addIdeaBtn) {
            addIdeaBtn.addEventListener('click', function () {
                const inp = document.getElementById('idea-input');
                const val = inp.value.trim();
                if (!val) return;
                const tag = scamperSelect ? scamperSelect.options[scamperSelect.selectedIndex].text.split(' ')[0] : 'Idea';
                ideas.push({ text: val, tag: tag, votes: 1 });
                localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
                inp.value = '';
                renderIdeas();
            });
        }

        // 6. Prototype Canvas Sketchpad
        const canvas = document.getElementById('dt-canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            let drawing = false;
            let penColor = '#4418e6';

            function getCoords(e) {
                const rect = canvas.getBoundingClientRect();
                const scaleX = canvas.width / rect.width;
                const scaleY = canvas.height / rect.height;
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                return {
                    x: (clientX - rect.left) * scaleX,
                    y: (clientY - rect.top) * scaleY
                };
            }

            function startDraw(e) {
                drawing = true;
                const pos = getCoords(e);
                ctx.beginPath();
                ctx.moveTo(pos.x, pos.y);
            }
            function moveDraw(e) {
                if (!drawing) return;
                e.preventDefault();
                const pos = getCoords(e);
                ctx.lineTo(pos.x, pos.y);
                ctx.strokeStyle = penColor;
                ctx.lineWidth = 3;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
            function stopDraw() {
                drawing = false;
            }

            canvas.addEventListener('mousedown', startDraw);
            canvas.addEventListener('mousemove', moveDraw);
            window.addEventListener('mouseup', stopDraw);
            canvas.addEventListener('touchstart', startDraw, { passive: true });
            canvas.addEventListener('touchmove', moveDraw, { passive: false });
            canvas.addEventListener('touchend', stopDraw);

            const colorPicker = document.getElementById('pen-color');
            if (colorPicker) {
                colorPicker.addEventListener('input', function () { penColor = colorPicker.value; });
            }
            const clearCanvasBtn = document.getElementById('clear-canvas-btn');
            if (clearCanvasBtn) {
                clearCanvasBtn.addEventListener('click', function () {
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                });
            }
            const saveCanvasBtn = document.getElementById('save-canvas-btn');
            if (saveCanvasBtn) {
                saveCanvasBtn.addEventListener('click', function () {
                    const link = document.createElement('a');
                    link.download = 'prototype-sketch.png';
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                    showToast('Prototype sketch downloaded!');
                });
            }
        }

        // 7. Test Stage Interactive Quiz
        const quizContainer = document.getElementById('dt-quiz');
        if (quizContainer) {
            const questions = [
                {
                    q: '1. Which Design Thinking stage focuses on understanding what users say, think, feel, and do?',
                    opts: ['Ideate', 'Empathy', 'Prototype', 'Test'],
                    ans: 1
                },
                {
                    q: '2. What is the main outcome of the Define stage?',
                    opts: ['Final CAD assembly', 'A clear user-centered Problem / POV Statement', 'Marketing launch plan', 'PCB soldering'],
                    ans: 1
                },
                {
                    q: '3. SCAMPER and Mind Mapping are primarily used in which stage?',
                    opts: ['Ideate', 'Test', 'Grading', 'Empathy'],
                    ans: 0
                },
                {
                    q: '4. Why do we build low-fidelity prototypes early?',
                    opts: ['To avoid user feedback', 'To test assumptions cheaply and iterate fast', 'To finalize mass production', 'To skip defining the problem'],
                    ans: 1
                }
            ];
            let score = 0;
            let answered = 0;
            const scoreEl = document.getElementById('quiz-score');

            questions.forEach(function (item) {
                const block = document.createElement('div');
                block.style.marginBottom = '1.8rem';
                const qTitle = document.createElement('p');
                qTitle.innerHTML = '<strong>' + item.q + '</strong>';
                block.appendChild(qTitle);

                item.opts.forEach(function (opt, idx) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'quiz-option';
                    btn.textContent = opt;
                    btn.addEventListener('click', function () {
                        if (block.dataset.done) return;
                        block.dataset.done = '1';
                        answered += 1;
                        if (idx === item.ans) {
                            btn.classList.add('correct');
                            score += 1;
                        } else {
                            btn.classList.add('wrong');
                            block.querySelectorAll('.quiz-option')[item.ans].classList.add('correct');
                        }
                        if (scoreEl) {
                            scoreEl.textContent = 'Score: ' + score + ' / ' + questions.length +
                                (answered === questions.length ? ' (Quiz Completed!)' : '');
                        }
                    });
                    block.appendChild(btn);
                });

                quizContainer.appendChild(block);
            });
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
})();
