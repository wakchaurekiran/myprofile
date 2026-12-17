(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const workbench = document.getElementById('dt-workbench');
        if (!workbench) return;

        // Gallery lightbox
        document.querySelectorAll('.dt-gallery img').forEach(function (img) {
            img.addEventListener('click', function () {
                window.PortfolioApp.openModal(
                    img.alt || 'Design Thinking Visual',
                    '<div style="text-align:center;"><img src="' + img.getAttribute('src') + '" alt="' + (img.alt || '') + '" style="max-width:100%;max-height:70vh;border-radius:0.5rem;"></div>'
                );
            });
        });

        // Syllabus experiment filter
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

        // Stage Tabs
        const tabs = workbench.querySelectorAll('.stage-tab');
        const panels = workbench.querySelectorAll('.stage-panel');
        function activateStage(stage) {
            tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.stage === stage); });
            panels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + stage); });
        }
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () { activateStage(tab.dataset.stage); });
        });
        document.querySelectorAll('[data-jump-stage]').forEach(function (link) {
            link.addEventListener('click', function () { activateStage(link.dataset.jumpStage); });
        });

        // 1. Empathy Map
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
                const inp = document.getElementById('empathy-note-input');
                const val = inp.value.trim();
                if (!val) return;
                empathyData[quad].push(val);
                localStorage.setItem(EMPATHY_KEY, JSON.stringify(empathyData));
                inp.value = '';
                renderEmpathy();
            });
        }

        // 2. Define POV / HMW Generator
        const genDefineBtn = document.getElementById('generate-define-btn');
        if (genDefineBtn) {
            const e = window.PortfolioApp.escapeHtml;
            genDefineBtn.addEventListener('click', function () {
                const user = document.getElementById('def-user').value.trim() || 'engineering students';
                const need = document.getElementById('def-need').value.trim() || 'a hands-on way to validate prototypes quickly';
                const insight = document.getElementById('def-insight').value.trim() || 'early testing prevents costly rework later';
                document.getElementById('define-output').innerHTML =
                    '<strong>Point-of-View (POV) Statement:</strong><br>' +
                    '<em>' + e(user) + '</em> needs <em>' + e(need) + '</em> because <em>' + e(insight) + '</em>.' +
                    '<br><br><strong>How Might We (HMW) Questions:</strong>' +
                    '<ul style="margin-top:0.4rem;padding-left:1.25rem;">' +
                    '<li>How might we help ' + e(user) + ' achieve ' + e(need) + ' in half the time?</li>' +
                    '<li>How might we turn the insight ("' + e(insight) + '") into a low-cost prototype?</li>' +
                    '</ul>';
            });
        }

        // 3. Ideate SCAMPER + Idea Board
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
            { text: 'QR-coded AR overlay guiding assembly steps in Tinkerers’ Lab', tag: 'Adapt', votes: 3 }
        ];

        function renderIdeas() {
            const list = document.getElementById('ideas-list');
            const e = window.PortfolioApp.escapeHtml;
            if (!list) return;
            list.innerHTML = '';
            ideas.slice().sort(function (a, b) { return b.votes - a.votes; }).forEach(function (idea) {
                const idx = ideas.indexOf(idea);
                const card = document.createElement('div');
                card.className = 'card';
                card.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:0.85rem 1rem;margin-top:0.6rem;';
                card.innerHTML =
                    '<div><span class="badge">' + e(idea.tag) + '</span> ' + e(idea.text) + '</div>' +
                    '<div style="display:flex;gap:0.45rem;">' +
                    '<button type="button" class="btn btn-primary btn-sm upvote-idea"><i class="fas fa-thumbs-up"></i> ' + idea.votes + '</button>' +
                    '<button type="button" class="btn btn-outline btn-sm del-idea" title="Delete"><i class="fas fa-trash"></i></button>' +
                    '</div>';
                card.querySelector('.upvote-idea').addEventListener('click', function () {
                    ideas[idx].votes += 1;
                    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
                    renderIdeas();
                });
                card.querySelector('.del-idea').addEventListener('click', function () {
                    ideas.splice(idx, 1);
                    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
                    renderIdeas();
                });
                list.appendChild(card);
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

        // 4. Prototype Canvas
        const canvas = document.getElementById('dt-canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            let drawing = false;
            let penColor = '#0f2347';

            function getCoords(e) {
                const rect = canvas.getBoundingClientRect();
                const cx = e.touches ? e.touches[0].clientX : e.clientX;
                const cy = e.touches ? e.touches[0].clientY : e.clientY;
                return { x: (cx - rect.left) * (canvas.width / rect.width), y: (cy - rect.top) * (canvas.height / rect.height) };
            }
            canvas.addEventListener('mousedown', function (e) { drawing = true; const p = getCoords(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
            canvas.addEventListener('mousemove', function (e) { if (!drawing) return; e.preventDefault(); const p = getCoords(e); ctx.lineTo(p.x, p.y); ctx.strokeStyle = penColor; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke(); });
            window.addEventListener('mouseup', function () { drawing = false; });
            canvas.addEventListener('touchstart', function (e) { drawing = true; const p = getCoords(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }, { passive: true });
            canvas.addEventListener('touchmove', function (e) { if (!drawing) return; e.preventDefault(); const p = getCoords(e); ctx.lineTo(p.x, p.y); ctx.strokeStyle = penColor; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke(); }, { passive: false });
            canvas.addEventListener('touchend', function () { drawing = false; });

            const picker = document.getElementById('pen-color');
            if (picker) picker.addEventListener('input', function () { penColor = picker.value; });
            const clr = document.getElementById('clear-canvas-btn');
            if (clr) clr.addEventListener('click', function () { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height); });
            const sav = document.getElementById('save-canvas-btn');
            if (sav) sav.addEventListener('click', function () {
                const a = document.createElement('a');
                a.download = 'prototype-sketch.png';
                a.href = canvas.toDataURL('image/png');
                a.click();
                window.PortfolioApp.showToast('Prototype sketch downloaded!');
            });
        }

        // 5. Quiz
        const quizEl = document.getElementById('dt-quiz');
        if (quizEl) {
            const questions = [
                { q: '1. Which Design Thinking stage focuses on understanding what users say, think, feel, and do?', opts: ['Ideate', 'Empathy', 'Prototype', 'Test'], ans: 1 },
                { q: '2. What is the main outcome of the Define stage?', opts: ['Final CAD assembly', 'A clear user-centered Problem / POV Statement', 'Marketing launch plan', 'PCB soldering'], ans: 1 },
                { q: '3. SCAMPER and Mind Mapping are primarily used in which stage?', opts: ['Ideate', 'Test', 'Grading', 'Empathy'], ans: 0 },
                { q: '4. Why do we build low-fidelity prototypes early?', opts: ['To avoid user feedback', 'To test assumptions cheaply and iterate fast', 'To finalize mass production', 'To skip defining the problem'], ans: 1 }
            ];
            let score = 0;
            let answered = 0;
            const scoreEl = document.getElementById('quiz-score');

            questions.forEach(function (item) {
                const wrap = document.createElement('div');
                wrap.style.marginBottom = '1.1rem';
                wrap.innerHTML = '<p><strong>' + item.q + '</strong></p>';
                item.opts.forEach(function (opt, idx) {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'quiz-option';
                    b.textContent = opt;
                    b.addEventListener('click', function () {
                        if (wrap.dataset.done) return;
                        wrap.dataset.done = '1';
                        answered += 1;
                        if (idx === item.ans) {
                            b.classList.add('correct');
                            score += 1;
                        } else {
                            b.classList.add('wrong');
                            wrap.querySelectorAll('.quiz-option')[item.ans].classList.add('correct');
                        }
                        if (scoreEl) scoreEl.textContent = 'Score: ' + score + ' / ' + questions.length + (answered === questions.length ? ' (Completed!)' : '');
                    });
                    wrap.appendChild(b);
                });
                quizEl.appendChild(wrap);
            });
        }
    });
})();
