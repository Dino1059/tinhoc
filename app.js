/* ==========================================================================
   HỆ THỐNG RÈN LUYỆN KIẾN THỨC TIN HỌC ĐẦU RA - LOGIC APP & CHAT HISTORY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- APP STATE ---
    let state = {
        allData: typeof KNOWLEDGE_DATA !== 'undefined' ? KNOWLEDGE_DATA : [],
        flashcardsData: typeof FLASHCARD_DATA !== 'undefined' ? FLASHCARD_DATA : [],
        userProgress: loadProgress(),
        currentTab: 'tab-theory',
        
        // Flashcard State
        fcFilteredData: [],
        fcCurrentIndex: 0,
        fcIsFlipped: false,
        
        // Quiz State
        quizMode: 'topic',
        quizSessionId: null,
        quizQuestions: [],
        quizCurrentIndex: 0,
        quizUserAnswers: {},
        quizTimer: null,
        quizTimeRemaining: 0,
        
        // Single Image Mindmap Zoom/Pan State
        zoomScale: 1.0,
        panX: 0,
        panY: 0,
        isDragging: false,
        startX: 0,
        startY: 0,
        isFullscreen: false,

        // Backend Integration & Chat History State
        backendUrl: '',
        backendOnline: false,
        currentSessionId: null,
        chatSessions: [],
        chatHistory: []
    };

    // --- INITIALIZATION ---
    initTheme();
    initTabs();
    initOnboardingModal();
    initTheoryTab();
    initTheoryOnlineModal();
    initSingleMindmapZoom();
    initFlashcardTab();
    initQuizTab();
    initWrongTab();
    initAiTab();
    initPdfUpload();
    updateGlobalStats();
    
    // Auto detect & sync with Backend API
    checkBackendHealth().then(() => {
        if (state.backendOnline) {
            syncDataWithBackend();
            loadChatSessionsFromBackend();
        } else {
            loadChatSessionsFromLocal();
        }
    });

    // ==========================================
    // 0. THEME & LOCALSTORAGE MANAGEMENT
    // ==========================================
    function initTheme() {
        const themeBtn = document.getElementById('theme-toggle');
        const savedTheme = localStorage.getItem('app_theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
        
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('app_theme', isDark ? 'dark' : 'light');
            themeBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        });
    }

    function initOnboardingModal() {
        const modal = document.getElementById('onboarding-modal');
        const openBtn = document.getElementById('open-onboarding-btn');
        const closeBtn = document.getElementById('close-onboarding-btn');
        const startBtn = document.getElementById('start-learning-btn');
        const dontShowCb = document.getElementById('dont-show-onboarding');

        if (!modal) return;

        // Auto show on first visit if preference not set to hide
        const hidePref = localStorage.getItem('hide_onboarding_guide');
        if (!hidePref) {
            setTimeout(() => modal.classList.add('active'), 500);
        }

        if (openBtn) {
            openBtn.addEventListener('click', () => modal.classList.add('active'));
        }

        const closeModal = () => {
            if (dontShowCb && dontShowCb.checked) {
                localStorage.setItem('hide_onboarding_guide', 'true');
            }
            modal.classList.remove('active');
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (startBtn) startBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function loadProgress() {
        const saved = localStorage.getItem('app_user_progress');
        if (saved) {
            try { return JSON.parse(saved); } catch(e){}
        }
        return { masteredIds: [], wrongIds: [] };
    }

    function saveProgress() {
        localStorage.setItem('app_user_progress', JSON.stringify(state.userProgress));
        updateGlobalStats();
    }

    function updateGlobalStats() {
        const total = state.allData.length || 1;
        const mastered = state.userProgress.masteredIds.length;
        const percent = Math.round((mastered / total) * 100);
        
        document.getElementById('mastery-percent').innerText = `${percent}%`;
        document.getElementById('wrong-count-badge').innerText = state.userProgress.wrongIds.length;
    }

    // ==========================================
    // 1. BACKEND AUTO DETECTION & HEALTH CHECK (DYNAMIC HOSTING)
    // ==========================================
    async function checkBackendHealth() {
        const statusEl = document.getElementById('backend-status-indicator');
        state.backendOnline = false;

        // 1. Try relative path / same origin (Works on Render, Cloud, and relative hosting)
        try {
            const relativeUrl = window.location.origin;
            const res = await fetch(`${relativeUrl}/api/v1/health`, { method: 'GET' });
            if (res.ok) {
                const data = await res.json();
                state.backendUrl = relativeUrl;
                state.backendOnline = true;

                if (statusEl) {
                    if (data.openai_key_configured) {
                        statusEl.className = 'status-indicator online';
                        statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Backend Online (${data.questions_count || 286} câu | ${data.model} Key OK)`;
                    } else {
                        statusEl.className = 'status-indicator online';
                        statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Backend Online (${data.questions_count || 286} câu | Chế độ Demo - Chưa nhập OpenAI Key)`;
                    }
                }
                return;
            }
        } catch (e) {}

        // 2. Fallback to Localhost ports for local development
        const ports = ['8000', '8001', '8002'];
        for (const p of ports) {
            try {
                const url = `http://localhost:${p}`;
                const res = await fetch(`${url}/api/v1/health`, { method: 'GET' });
                if (res.ok) {
                    const data = await res.json();
                    state.backendUrl = url;
                    state.backendOnline = true;

                    if (statusEl) {
                        if (data.openai_key_configured) {
                            statusEl.className = 'status-indicator online';
                            statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Backend Online (${url} | ${data.model} Key OK)`;
                        } else {
                            statusEl.className = 'status-indicator online';
                            statusEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Backend Online (${url} | Chế độ Demo - Chưa nhập OpenAI Key)`;
                        }
                    }
                    break;
                }
            } catch (e) {}
        }

        if (!state.backendOnline && statusEl) {
            statusEl.className = 'status-indicator offline';
            statusEl.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Chưa bật Backend (Chạy lệnh 'python3 server.py' ở Terminal)`;
        }
    }

    async function syncDataWithBackend() {
        try {
            const res = await fetch(`${state.backendUrl}/api/v1/questions?limit=500`);
            if (res.ok) {
                const json = await res.json();
                if (json.data && json.data.length > 0) {
                    state.allData = json.data;
                    renderTheoryList();
                    filterFlashcards();
                    renderCurrentFlashcard();
                    updateGlobalStats();
                }
            }
        } catch(e) {}
    }

    // ==========================================
    // 2. NAVIGATION & TABS
    // ==========================================
    function initTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');
                switchTab(targetTab);
            });
        });
    }

    function switchTab(tabId) {
        state.currentTab = tabId;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        
        const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
        const activePanel = document.getElementById(tabId);
        
        if (activeBtn) activeBtn.classList.add('active');
        if (activePanel) activePanel.classList.add('active');

        if (tabId === 'tab-wrong') {
            renderWrongList();
        } else if (tabId === 'tab-ai') {
            checkBackendHealth();
            if (state.backendOnline) loadChatSessionsFromBackend();
        }
    }

    // ==========================================
    // 3. TAB 1: HIỂU (LÝ THUYẾT & TIM KIẾM) & ONLINE MODAL
    // ==========================================
    function initTheoryTab() {
        const searchInput = document.getElementById('theory-search');
        const filterSelect = document.getElementById('theory-category-filter');

        searchInput.addEventListener('input', renderTheoryList);
        filterSelect.addEventListener('change', renderTheoryList);

        renderTheoryList();
    }

    function initTheoryOnlineModal() {
        const openBtn = document.getElementById('open-theory-modal-btn');
        const closeBtn = document.getElementById('close-theory-modal-btn');
        const overlay = document.getElementById('theory-modal-overlay');
        const bodyEl = document.getElementById('theory-modal-body');

        if (!openBtn || !overlay) return;

        openBtn.addEventListener('click', async () => {
            overlay.classList.add('active');
            bodyEl.innerHTML = `<div class="text-center" style="padding: 40px;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 32px; color: var(--primary-color);"></i><p style="margin-top: 10px;">Đang tải toàn bộ tài liệu lý thuyết...</p></div>`;

            try {
                const res = await fetch('Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md');
                if (res.ok) {
                    const text = await res.text();
                    bodyEl.innerHTML = formatMarkdownDocument(text);
                } else {
                    bodyEl.innerHTML = `<div class="text-center" style="color: var(--danger-color); padding: 40px;"><i class="fa-solid fa-circle-exclamation" style="font-size: 36px;"></i><p>Không thể tải tài liệu. Vui lòng tải file .TXT về máy để xem.</p></div>`;
                }
            } catch(e) {
                bodyEl.innerHTML = `<div class="text-center" style="color: var(--danger-color); padding: 40px;"><p>Lỗi kết nối: ${e.message}</p></div>`;
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
        }

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.classList.remove('active');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('active')) {
                overlay.classList.remove('active');
            }
        });
    }

    function formatMarkdownDocument(text) {
        if (!text) return '';
        let lines = text.split('\n');
        let html = '';
        lines.forEach(line => {
            let l = escapeHtml(line);
            if (l.startsWith('# ')) {
                html += `<h1>${l.substring(2)}</h1>`;
            } else if (l.startsWith('## ')) {
                html += `<h2>${l.substring(3)}</h2>`;
            } else if (l.startsWith('### ')) {
                html += `<h3>${l.substring(4)}</h3>`;
            } else if (l.startsWith('- ')) {
                html += `<p style="margin-left: 16px; margin-bottom: 6px;">• ${l.substring(2)}</p>`;
            } else if (l.trim() === '---') {
                html += `<hr style="margin: 16px 0; border: none; border-top: 1px solid var(--border-color);" />`;
            } else if (l.trim() !== '') {
                html += `<p style="margin-bottom: 8px;">${l}</p>`;
            }
        });
        return html;
    }

    async function renderTheoryList() {
        const container = document.getElementById('theory-list-container');
        const query = document.getElementById('theory-search').value.toLowerCase().trim();
        const catFilter = document.getElementById('theory-category-filter').value;

        let filtered = state.allData;

        if (state.backendOnline) {
            try {
                const url = `${state.backendUrl}/api/v1/questions?category=${catFilter}&search=${encodeURIComponent(query)}&limit=500`;
                const res = await fetch(url);
                if (res.ok) {
                    const resJson = await res.json();
                    filtered = resJson.data;
                }
            } catch(e) {
                filtered = filterDataLocally(query, catFilter);
            }
        } else {
            filtered = filterDataLocally(query, catFilter);
        }

        if (!filtered || filtered.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 40px; color: var(--text-muted);">
                    <i class="fa-solid fa-magnifying-glass" style="font-size: 36px; margin-bottom: 12px;"></i>
                    <p>Không tìm thấy kiến thức phù hợp với từ khóa "${query}".</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(item => `
            <div class="theory-item" id="theory-item-${item.id}">
                <div class="theory-item-header">
                    <span class="theory-cat-tag">${item.category_title}</span>
                    <button class="btn btn-outline btn-sm bookmark-btn ${state.userProgress.masteredIds.includes(item.id) ? 'active' : ''}" 
                            data-id="${item.id}" title="Đánh dấu đã thuộc">
                        <i class="fa-solid fa-check"></i> ${state.userProgress.masteredIds.includes(item.id) ? 'Đã thuộc' : 'Chưa thuộc'}
                    </button>
                </div>
                <div class="theory-question">Câu ${item.id}: ${escapeHtml(item.question)}</div>
                <div class="theory-answer">➜ Key: ${escapeHtml(item.answer)}</div>
                <div class="theory-exp"><i class="fa-solid fa-info-circle"></i> <strong>Giải thích bản chất:</strong> ${escapeHtml(item.explanation)}</div>
                <div class="theory-hook">${escapeHtml(item.memory_hook)}</div>
            </div>
        `).join('');

        container.querySelectorAll('.bookmark-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                toggleMastered(id);
                renderTheoryList();
            });
        });
    }

    function filterDataLocally(query, catFilter) {
        return state.allData.filter(item => {
            const matchesCat = (catFilter === 'all') || (item.category === catFilter);
            const matchesQuery = !query || 
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query) ||
                item.explanation.toLowerCase().includes(query) ||
                item.memory_hook.toLowerCase().includes(query);
            return matchesCat && matchesQuery;
        });
    }

    function toggleMastered(id) {
        const idx = state.userProgress.masteredIds.indexOf(id);
        if (idx > -1) {
            state.userProgress.masteredIds.splice(idx, 1);
        } else {
            state.userProgress.masteredIds.push(id);
            const wIdx = state.userProgress.wrongIds.indexOf(id);
            if (wIdx > -1) state.userProgress.wrongIds.splice(wIdx, 1);
        }
        saveProgress();
    }

    // ==========================================
    // 4. TAB 2: SINGLE MINDMAP IMAGE ZOOM & PAN
    // ==========================================
    function initSingleMindmapZoom() {
        const viewport = document.getElementById('mindmap-viewport');
        const canvas = document.getElementById('mindmap-canvas');
        const zoomInBtn = document.getElementById('zoom-in-btn');
        const zoomOutBtn = document.getElementById('zoom-out-btn');
        const zoomResetBtn = document.getElementById('zoom-reset-btn');
        const zoomFsBtn = document.getElementById('zoom-fullscreen-btn');
        const exitFsBtn = document.getElementById('exit-fullscreen-btn');

        if (!viewport || !canvas) return;

        zoomInBtn.addEventListener('click', () => {
            state.zoomScale = Math.min(3.5, state.zoomScale + 0.25);
            updateMindmapTransform();
        });

        zoomOutBtn.addEventListener('click', () => {
            state.zoomScale = Math.max(0.4, state.zoomScale - 0.25);
            updateMindmapTransform();
        });

        zoomResetBtn.addEventListener('click', () => {
            state.zoomScale = 1.0;
            state.panX = 0;
            state.panY = 0;
            updateMindmapTransform();
        });

        zoomFsBtn.addEventListener('click', toggleFullscreen);
        if (exitFsBtn) exitFsBtn.addEventListener('click', exitFullscreen);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isFullscreen) {
                exitFullscreen();
            }
        });

        viewport.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.15 : -0.15;
            state.zoomScale = Math.min(3.5, Math.max(0.4, state.zoomScale + delta));
            updateMindmapTransform();
        }, { passive: false });

        viewport.addEventListener('mousedown', (e) => {
            state.isDragging = true;
            state.startX = e.clientX - state.panX;
            state.startY = e.clientY - state.panY;
            viewport.classList.add('grabbing');
        });

        window.addEventListener('mousemove', (e) => {
            if (!state.isDragging) return;
            state.panX = e.clientX - state.startX;
            state.panY = e.clientY - state.startY;
            updateMindmapTransform();
        });

        window.addEventListener('mouseup', () => {
            if (state.isDragging) {
                state.isDragging = false;
                viewport.classList.remove('grabbing');
            }
        });
    }

    function toggleFullscreen() {
        if (state.isFullscreen) {
            exitFullscreen();
        } else {
            enterFullscreen();
        }
    }

    function enterFullscreen() {
        const viewport = document.getElementById('mindmap-viewport');
        const zoomFsBtn = document.getElementById('zoom-fullscreen-btn');
        state.isFullscreen = true;
        viewport.classList.add('fullscreen');
        if (zoomFsBtn) zoomFsBtn.innerHTML = '<i class="fa-solid fa-compress"></i> Thu nhỏ (ESC)';
    }

    function exitFullscreen() {
        const viewport = document.getElementById('mindmap-viewport');
        const zoomFsBtn = document.getElementById('zoom-fullscreen-btn');
        state.isFullscreen = false;
        if (viewport) viewport.classList.remove('fullscreen');
        if (zoomFsBtn) zoomFsBtn.innerHTML = '<i class="fa-solid fa-expand"></i> Toàn màn hình';
    }

    function updateMindmapTransform() {
        const canvas = document.getElementById('mindmap-canvas');
        const displayEl = document.getElementById('zoom-level-display');
        
        if (canvas) {
            canvas.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoomScale})`;
        }
        if (displayEl) {
            displayEl.innerText = `Tỷ lệ: ${Math.round(state.zoomScale * 100)}%`;
        }
    }

    // ==========================================
    // 5. TAB 3: THẺ GHI NHỚ (FLASHCARDS)
    // ==========================================
    function initFlashcardTab() {
        const flashcardEl = document.getElementById('flashcard');
        const catFilter = document.getElementById('flashcard-category-filter');
        const shuffleBtn = document.getElementById('fc-shuffle-btn');

        flashcardEl.addEventListener('click', flipFlashcard);

        document.addEventListener('keydown', (e) => {
            if (state.currentTab === 'tab-flashcard' && e.code === 'Space') {
                e.preventDefault();
                flipFlashcard();
            }
        });

        catFilter.addEventListener('change', () => {
            filterFlashcards();
            renderCurrentFlashcard();
        });

        shuffleBtn.addEventListener('click', () => {
            shuffleArray(state.fcFilteredData);
            state.fcCurrentIndex = 0;
            renderCurrentFlashcard();
        });

        document.getElementById('fc-prev-btn').addEventListener('click', prevFlashcard);
        document.getElementById('fc-next-btn').addEventListener('click', nextFlashcard);

        document.getElementById('fc-hard-btn').addEventListener('click', () => markRating('hard'));
        document.getElementById('fc-medium-btn').addEventListener('click', () => markRating('medium'));
        document.getElementById('fc-easy-btn').addEventListener('click', () => markRating('easy'));

        filterFlashcards();
        renderCurrentFlashcard();
    }

    async function filterFlashcards() {
        const cat = document.getElementById('flashcard-category-filter').value;
        
        if (state.backendOnline) {
            try {
                const res = await fetch(`${state.backendUrl}/api/v1/flashcards?category=${cat}`);
                if (res.ok) {
                    const json = await res.json();
                    if (json.cards) {
                        state.fcFilteredData = json.cards.map(c => ({
                            id: c.id,
                            category_title: c.front.tag,
                            question: c.front.question,
                            answer: c.back.answer,
                            explanation: c.back.explanation,
                            memory_hook: c.back.memory_hook
                        }));
                        state.fcCurrentIndex = 0;
                        return;
                    }
                }
            } catch(e) {}
        }

        const fcSource = (state.flashcardsData && state.flashcardsData.length > 0) ? state.flashcardsData : state.allData;
        if (cat === 'all') {
            state.fcFilteredData = [...fcSource];
        } else {
            state.fcFilteredData = fcSource.filter(d => d.category === cat);
        }
        state.fcCurrentIndex = 0;
    }

    function flipFlashcard() {
        const card = document.getElementById('flashcard');
        state.fcIsFlipped = !state.fcIsFlipped;
        if (state.fcIsFlipped) {
            card.classList.add('flipped');
        } else {
            card.classList.remove('flipped');
        }
    }

    function renderCurrentFlashcard() {
        const card = document.getElementById('flashcard');
        card.classList.remove('flipped');
        state.fcIsFlipped = false;

        const total = state.fcFilteredData.length;
        if (total === 0) return;

        const current = state.fcFilteredData[state.fcCurrentIndex];

        document.getElementById('fc-current-index').innerText = state.fcCurrentIndex + 1;
        document.getElementById('fc-total-count').innerText = total;

        document.getElementById('fc-tag').innerText = current.category_title || "LÝ THUYẾT";
        document.getElementById('fc-question').innerText = current.question;

        document.getElementById('fc-back-tag').innerText = "ĐÁP ÁN CHUẨN";
        document.getElementById('fc-answer').innerText = "➜ " + current.answer;
        document.getElementById('fc-explanation').innerHTML = "<strong>Giải thích:</strong> " + escapeHtml(current.explanation);
        document.getElementById('fc-hook').innerText = current.memory_hook;
    }

    function prevFlashcard() {
        if (state.fcCurrentIndex > 0) {
            state.fcCurrentIndex--;
            renderCurrentFlashcard();
        }
    }

    function nextFlashcard() {
        if (state.fcCurrentIndex < state.fcFilteredData.length - 1) {
            state.fcCurrentIndex++;
            renderCurrentFlashcard();
        } else {
            state.fcCurrentIndex = 0;
            renderCurrentFlashcard();
        }
    }

    async function markRating(type) {
        const current = state.fcFilteredData[state.fcCurrentIndex];
        if (!current) return;

        if (type === 'easy') {
            if (!state.userProgress.masteredIds.includes(current.id)) {
                state.userProgress.masteredIds.push(current.id);
            }
            const wIdx = state.userProgress.wrongIds.indexOf(current.id);
            if (wIdx > -1) state.userProgress.wrongIds.splice(wIdx, 1);
        } else if (type === 'hard') {
            if (!state.userProgress.wrongIds.includes(current.id)) {
                state.userProgress.wrongIds.push(current.id);
            }
        }

        if (state.backendOnline) {
            try {
                await fetch(`${state.backendUrl}/api/v1/flashcards/rate`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question_id: current.id, rating: type })
                });
            } catch (e) {}
        }

        saveProgress();
        nextFlashcard();
    }

    // ==========================================
    // 6. TAB 4: THI TRẮC NGHIỆM (QUIZ ENGINE)
    // ==========================================
    function getSelectedQuizSourceData() {
        const sourceSelect = document.getElementById('quiz-source-select');
        const sourceVal = sourceSelect ? sourceSelect.value : 'core';
        if (sourceVal === 'core' && typeof CORE_183_DATA !== 'undefined') {
            return CORE_183_DATA;
        }
        return state.allData;
    }

    function initQuizTab() {
        document.querySelectorAll('.start-quiz-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.currentTarget.getAttribute('data-type');
                startQuiz(type);
            });
        });

        document.querySelectorAll('.start-exam60-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const examId = parseInt(e.currentTarget.getAttribute('data-examid'));
                startExam60(examId);
            });
        });

        document.getElementById('quit-quiz-btn').addEventListener('click', quitQuiz);
        document.getElementById('quiz-prev-btn').addEventListener('click', prevQuizQuestion);
        document.getElementById('quiz-next-btn').addEventListener('click', nextQuizQuestion);
        document.getElementById('restart-quiz-btn').addEventListener('click', () => switchQuizScreen('setup'));
        document.getElementById('review-wrong-quiz-btn').addEventListener('click', () => switchTab('tab-wrong'));
    }

    function startExam60(examId) {
        state.quizMode = `exam60_${examId}`;
        state.quizUserAnswers = {};
        state.quizCurrentIndex = 0;

        if (typeof EXAMS_60_DATA !== 'undefined' && EXAMS_60_DATA[examId - 1]) {
            const examObj = EXAMS_60_DATA[examId - 1];
            state.quizQuestions = [...examObj.questions];
            state.quizTimeRemaining = examObj.duration_seconds || 1800;
        } else {
            // Fallback: Pick 60 questions evenly across 4 categories
            const sourcePool = getSelectedQuizSourceData();
            const cats = ['web', 'photoshop', 'gis', 'ict_agri'];
            let examQs = [];
            cats.forEach(c => {
                let pool = sourcePool.filter(q => q.category === c);
                shuffleArray(pool);
                examQs.push(...pool.slice(0, 15));
            });
            shuffleArray(examQs);
            state.quizQuestions = examQs;
            state.quizTimeRemaining = 1800; // 30 minutes
        }

        switchQuizScreen('running');
        startQuizTimer();
        renderQuizQuestion();
    }

    function switchQuizScreen(screenName) {
        document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
        if (screenName === 'setup') {
            document.getElementById('quiz-setup-screen').classList.add('active');
            if (state.quizTimer) clearInterval(state.quizTimer);
        } else if (screenName === 'running') {
            document.getElementById('quiz-running-screen').classList.add('active');
        } else if (screenName === 'result') {
            document.getElementById('quiz-result-screen').classList.add('active');
            if (state.quizTimer) clearInterval(state.quizTimer);
        }
    }

    async function startQuiz(type) {
        state.quizMode = type;
        state.quizUserAnswers = {};
        state.quizCurrentIndex = 0;

        const sourcePool = getSelectedQuizSourceData();

        if (type === 'topic') {
            const cat = document.getElementById('quiz-topic-select').value;
            const topicPool = sourcePool.filter(d => d.category === cat);
            shuffleArray(topicPool);
            state.quizQuestions = topicPool.slice(0, 15);
            state.quizTimeRemaining = 15 * 60;
        } else {
            const examPool = [...sourcePool];
            shuffleArray(examPool);
            state.quizQuestions = examPool.slice(0, 50);
            state.quizTimeRemaining = 25 * 60;
        }

        switchQuizScreen('running');
        startQuizTimer();
        renderQuizQuestion();
    }

    function startQuizTimer() {
        if (state.quizTimer) clearInterval(state.quizTimer);
        updateTimerDisplay();
        state.quizTimer = setInterval(() => {
            state.quizTimeRemaining--;
            updateTimerDisplay();
            if (state.quizTimeRemaining <= 0) {
                clearInterval(state.quizTimer);
                finishQuiz();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const mins = Math.floor(state.quizTimeRemaining / 60);
        const secs = state.quizTimeRemaining % 60;
        document.getElementById('timer-display').innerText = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    function renderQuizQuestion() {
        const total = state.quizQuestions.length;
        const current = state.quizQuestions[state.quizCurrentIndex];
        if (!current) return;

        document.getElementById('quiz-progress-text').innerText = `Câu ${state.quizCurrentIndex + 1} / ${total}`;
        document.getElementById('quiz-category-badge').innerText = current.category_title || "Luyện tập";
        document.getElementById('quiz-question-text').innerText = current.question;

        const optionsContainer = document.getElementById('quiz-options-container');
        const expBox = document.getElementById('quiz-explanation-box');
        expBox.classList.add('hidden');

        const submittedAnswer = state.quizUserAnswers[current.id];
        const isShortAnswer = (!current.options || current.options.length < 2 || current.type === 'short_answer');

        if (isShortAnswer) {
            // Short Answer / Direct Text Input Mode
            const hasAnswered = (submittedAnswer !== undefined);
            optionsContainer.innerHTML = `
                <div class="short-answer-box" style="padding: 16px; background: var(--bg-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 12px;">
                    <label style="font-weight: 700; font-size: 14px; color: var(--text-main);">
                        <i class="fa-solid fa-pen-to-square"></i> Nhập câu trả lời hoặc đáp án của bạn:
                    </label>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <input type="text" id="short-answer-input" placeholder="Gõ đáp án của bạn tại đây (ví dụ: A, Layer, 120 múi, #FFFFFF)..." 
                               value="${escapeHtml(submittedAnswer || '')}" 
                               ${hasAnswered ? 'disabled' : ''}
                               style="flex: 1; min-width: 240px; padding: 12px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--bg-card); color: var(--text-main); font-size: 14px; outline: none;">
                        <button class="btn btn-primary" id="submit-short-answer-btn" ${hasAnswered ? 'disabled' : ''}>
                            <i class="fa-solid fa-paper-plane"></i> Nộp câu trả lời
                        </button>
                    </div>
                </div>
            `;

            if (!hasAnswered) {
                const submitBtn = document.getElementById('submit-short-answer-btn');
                const inputEl = document.getElementById('short-answer-input');

                const processSubmission = () => {
                    const val = inputEl.value.trim();
                    if (!val) {
                        alert('Vui lòng gõ câu trả lời trước khi nộp!');
                        return;
                    }

                    state.quizUserAnswers[current.id] = val;

                    // Evaluate correctness (fuzzy string match)
                    const normUser = val.toLowerCase().replace(/[^\w\s]/g, '').trim();
                    const normAns = (current.answer || '').toLowerCase().replace(/[^\w\s]/g, '').trim();
                    const isCorrect = normUser === normAns || (normAns.length > 2 && normUser.includes(normAns)) || (normUser.length > 2 && normAns.includes(normUser));

                    if (!isCorrect) {
                        if (!state.userProgress.wrongIds.includes(current.id)) {
                            state.userProgress.wrongIds.push(current.id);
                        }
                    } else {
                        if (!state.userProgress.masteredIds.includes(current.id)) {
                            state.userProgress.masteredIds.push(current.id);
                        }
                    }
                    saveProgress();
                    renderQuizQuestion();
                };

                submitBtn.addEventListener('click', processSubmission);
                inputEl.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') processSubmission();
                });
            } else {
                const normUser = submittedAnswer.toLowerCase().replace(/[^\w\s]/g, '').trim();
                const normAns = (current.answer || '').toLowerCase().replace(/[^\w\s]/g, '').trim();
                const isCorrect = normUser === normAns || (normAns.length > 2 && normUser.includes(normAns)) || (normUser.length > 2 && normAns.includes(normUser));
                showQuizExplanation(isCorrect, current);
            }

        } else {
            // Multiple Choice Options Mode (A/B/C/D)
            const prefixes = ['A', 'B', 'C', 'D'];
            const selectedIndex = submittedAnswer;

            optionsContainer.innerHTML = current.options.map((opt, i) => {
                let extraClass = '';
                if (selectedIndex !== undefined) {
                    if (opt === current.answer) {
                        extraClass = 'correct';
                    } else if (i === selectedIndex) {
                        extraClass = 'incorrect';
                    }
                }

                return `
                    <button class="option-btn ${extraClass}" data-index="${i}">
                        <span class="option-prefix">${prefixes[i]}</span>
                        <span>${escapeHtml(opt)}</span>
                    </button>
                `;
            }).join('');

            optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (state.quizUserAnswers[current.id] !== undefined) return;

                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    state.quizUserAnswers[current.id] = idx;

                    const selectedOption = current.options[idx];
                    const isCorrect = (selectedOption === current.answer);

                    if (!isCorrect) {
                        if (!state.userProgress.wrongIds.includes(current.id)) {
                            state.userProgress.wrongIds.push(current.id);
                        }
                    } else {
                        if (!state.userProgress.masteredIds.includes(current.id)) {
                            state.userProgress.masteredIds.push(current.id);
                        }
                    }
                    saveProgress();

                    renderQuizQuestion();
                });
            });

            if (selectedIndex !== undefined) {
                const isCorrect = (current.options[selectedIndex] === current.answer);
                showQuizExplanation(isCorrect, current);
            }
        }

        document.getElementById('quiz-prev-btn').disabled = (state.quizCurrentIndex === 0);
        if (state.quizCurrentIndex === total - 1) {
            document.getElementById('quiz-next-btn').innerHTML = 'Nộp bài thi <i class="fa-solid fa-check-double"></i>';
        } else {
            document.getElementById('quiz-next-btn').innerHTML = 'Câu tiếp theo <i class="fa-solid fa-chevron-right"></i>';
        }
    }


    function showQuizExplanation(isCorrect, item) {
        const expBox = document.getElementById('quiz-explanation-box');
        const statusEl = document.getElementById('explanation-status');
        const textEl = document.getElementById('exp-text-content');
        const hookEl = document.getElementById('exp-hook-content');

        expBox.classList.remove('hidden');
        if (isCorrect) {
            statusEl.innerHTML = `<span style="color: var(--accent-color); font-weight: 700; font-size: 15px;"><i class="fa-solid fa-circle-check"></i> CHÍNH XÁC! HOÀN HẢO.</span>`;
        } else {
            statusEl.innerHTML = `<span style="color: var(--danger-color); font-weight: 700; font-size: 15px;"><i class="fa-solid fa-circle-xmark"></i> CHƯA ĐÚNG. Đáp án đúng là: ${escapeHtml(item.answer)}</span>`;
        }

        const expText = item.explanation || "";
        if (expText && !expText.includes("Bản chất kỹ thuật của")) {
            textEl.style.display = 'block';
            textEl.innerHTML = `<strong>Giải thích bản chất:</strong> ${escapeHtml(expText)}`;
        } else {
            textEl.style.display = 'none';
        }

        const hookText = item.memory_hook || "";
        if (hookText && !hookText.includes("Bản chất kỹ thuật của")) {
            hookEl.style.display = 'block';
            hookEl.innerHTML = escapeHtml(hookText);
        } else {
            hookEl.style.display = 'none';
        }
    }

    function prevQuizQuestion() {
        if (state.quizCurrentIndex > 0) {
            state.quizCurrentIndex--;
            renderQuizQuestion();
        }
    }

    function nextQuizQuestion() {
        const total = state.quizQuestions.length;
        if (state.quizCurrentIndex < total - 1) {
            state.quizCurrentIndex++;
            renderQuizQuestion();
        } else {
            finishQuiz();
        }
    }

    async function finishQuiz() {
        if (state.quizTimer) clearInterval(state.quizTimer);

        let score = 0;
        const total = state.quizQuestions.length;

        if (state.backendOnline && state.quizSessionId) {
            try {
                const submitAnswers = {};
                state.quizQuestions.forEach(q => {
                    const uIdx = state.quizUserAnswers[q.id];
                    if (uIdx !== undefined) submitAnswers[q.id] = q.options[uIdx];
                });

                const res = await fetch(`${state.backendUrl}/api/v1/quiz/submit`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ session_id: state.quizSessionId, answers: submitAnswers })
                });

                if (res.ok) {
                    const resJson = await res.json();
                    document.getElementById('result-score').innerText = resJson.score;
                    document.getElementById('result-total').innerText = resJson.total;
                    document.getElementById('result-percentage').innerText = `${resJson.percentage}%`;
                    
                    const msgEl = document.getElementById('result-message');
                    if (resJson.percentage >= 80) {
                        msgEl.innerText = "Xuất sắc! Bạn đã nắm rất vững kiến thức bài học.";
                    } else if (resJson.percentage >= 60) {
                        msgEl.innerText = "Khá tốt! Hãy ôn lại các câu chưa đúng để đạt điểm tối đa.";
                    } else {
                        msgEl.innerText = "Bạn cần luyện tập thêm. Hãy sử dụng Thẻ ghi nhớ & Sơ đồ tư duy để củng cố.";
                    }

                    switchQuizScreen('result');
                    return;
                }
            } catch(e) {}
        }

        state.quizQuestions.forEach(q => {
            const userIdx = state.quizUserAnswers[q.id];
            if (userIdx !== undefined && q.options[userIdx] === q.answer) {
                score++;
            }
        });

        const percent = Math.round((score / total) * 100);
        document.getElementById('result-score').innerText = score;
        document.getElementById('result-total').innerText = total;
        document.getElementById('result-percentage').innerText = `${percent}%`;

        const msgEl = document.getElementById('result-message');
        if (percent >= 80) {
            msgEl.innerText = "Xuất sắc! Bạn đã nắm rất vững kiến thức bài học.";
        } else if (percent >= 60) {
            msgEl.innerText = "Khá tốt! Hãy ôn lại các câu chưa đúng để đạt điểm tối đa.";
        } else {
            msgEl.innerText = "Bạn cần luyện tập thêm. Hãy sử dụng Thẻ ghi nhớ & Sơ đồ tư duy để củng cố.";
        }

        switchQuizScreen('result');
    }

    function quitQuiz() {
        if (confirm("Bạn có chắc chắn muốn dừng bài thi trắc nghiệm?")) {
            switchQuizScreen('setup');
        }
    }

    // ==========================================
    // 7. TAB 5: ÔN CÂU SAI (WRONG BANK)
    // ==========================================
    function initWrongTab() {
        document.getElementById('clear-wrong-btn').addEventListener('click', async () => {
            if (confirm("Bạn muốn xóa toàn bộ danh sách câu sai?")) {
                state.userProgress.wrongIds = [];
                
                if (state.backendOnline) {
                    try {
                        await fetch(`${state.backendUrl}/api/v1/user/wrong-bank`, { method: 'DELETE' });
                    } catch(e) {}
                }

                saveProgress();
                renderWrongList();
            }
        });
    }

    async function renderWrongList() {
        const container = document.getElementById('wrong-list-container');
        let wrongItems = state.allData.filter(d => state.userProgress.wrongIds.includes(d.id));

        if (state.backendOnline) {
            try {
                const res = await fetch(`${state.backendUrl}/api/v1/user/wrong-bank`);
                if (res.ok) {
                    const json = await res.json();
                    if (json.questions && json.questions.length > 0) {
                        wrongItems = json.questions;
                    }
                }
            } catch(e) {}
        }

        if (wrongItems.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 40px; color: var(--text-muted);">
                    <i class="fa-solid fa-circle-check" style="font-size: 42px; color: var(--accent-color); margin-bottom: 12px;"></i>
                    <p>Tuyệt vời! Bạn không có câu hỏi nào trong danh sách làm sai.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = wrongItems.map(item => `
            <div class="theory-item" style="border-left: 4px solid var(--danger-color);">
                <div class="theory-item-header">
                    <span class="theory-cat-tag">${item.category_title || 'Câu sai'}</span>
                    <button class="btn btn-outline btn-sm remove-wrong-btn" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i> Xóa khỏi câu sai
                    </button>
                </div>
                <div class="theory-question">Câu hỏi: ${escapeHtml(item.question)}</div>
                <div class="theory-answer">➜ Đáp án đúng: ${escapeHtml(item.answer)}</div>
                <div class="theory-exp">${escapeHtml(item.explanation)}</div>
                <div class="theory-hook">${escapeHtml(item.memory_hook)}</div>
            </div>
        `).join('');

        container.querySelectorAll('.remove-wrong-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const idx = state.userProgress.wrongIds.indexOf(id);
                if (idx > -1) {
                    state.userProgress.wrongIds.splice(idx, 1);
                }

                if (state.backendOnline) {
                    try {
                        await fetch(`${state.backendUrl}/api/v1/user/wrong-bank`, {
                            method: 'DELETE',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ question_id: id })
                        });
                    } catch(e) {}
                }

                saveProgress();
                renderWrongList();
            });
        });
    }

    // ==========================================
    // 8. TAB 6: TRỢ LÝ AI & UPLOAD PDF MỚI (LLM BACKEND)
    // ==========================================
    function initAiTab() {
        const sendBtn = document.getElementById('ai-chat-send-btn');
        const chatInput = document.getElementById('ai-chat-input');
        const genBtn = document.getElementById('gen-submit-btn');
        const newChatBtn = document.getElementById('ai-chat-new-btn');

        sendBtn.addEventListener('click', sendChatMessage);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendChatMessage();
        });

        if (newChatBtn) {
            newChatBtn.addEventListener('click', createNewChatSession);
        }

        genBtn.addEventListener('click', generateAiQuestions);
    }

    function initPdfUpload() {
        const uploadBtn = document.getElementById('pdf-upload-submit-btn');
        const fileInput = document.getElementById('pdf-upload-input');
        const catSelect = document.getElementById('pdf-category-select');
        const statusEl = document.getElementById('pdf-upload-status');

        if (!uploadBtn || !fileInput) return;

        uploadBtn.addEventListener('click', async () => {
            const file = fileInput.files[0];
            if (!file) {
                alert('Vui lòng chọn 1 tệp PDF, TXT hoặc JSON từ máy tính của bạn!');
                return;
            }

            const cat = catSelect ? catSelect.value : 'web';
            statusEl.innerHTML = `<span style="color: var(--primary-color);"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải lên và trích xuất dữ liệu AI từ "${escapeHtml(file.name)}"...</span>`;
            uploadBtn.disabled = true;

            try {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('category', cat);

                const res = await fetch(`${state.backendUrl}/api/v1/upload-pdf`, {
                    method: 'POST',
                    body: formData
                });

                if (!res.ok) {
                    const errJson = await res.json();
                    throw new Error(errJson.detail || 'Lỗi xử lý tệp');
                }

                const resData = await res.json();
                statusEl.innerHTML = `<span style="color: var(--accent-color);"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(resData.message)}</span>`;
                fileInput.value = '';

                // Re-sync backend questions across all 6 tabs!
                await syncDataWithBackend();
                checkBackendHealth();
                alert(`🎉 ${resData.message}`);

            } catch (err) {
                statusEl.innerHTML = `<span style="color: var(--danger-color);"><i class="fa-solid fa-circle-exclamation"></i> Lỗi: ${escapeHtml(err.message)}</span>`;
            } finally {
                uploadBtn.disabled = false;
            }
        });
    }

    async function loadChatSessionsFromBackend() {
        try {
            const res = await fetch(`${state.backendUrl}/api/v1/ai/sessions`);
            if (res.ok) {
                const data = await res.json();
                state.chatSessions = data.sessions || [];
                renderChatSessionsSidebar();
                
                if (state.chatSessions.length > 0 && !state.currentSessionId) {
                    selectChatSession(state.chatSessions[0].id);
                }
            }
        } catch(e) {
            loadChatSessionsFromLocal();
        }
    }

    function loadChatSessionsFromLocal() {
        const saved = localStorage.getItem('app_chat_sessions');
        if (saved) {
            try { state.chatSessions = JSON.parse(saved); } catch(e) { state.chatSessions = []; }
        }
        renderChatSessionsSidebar();
        if (state.chatSessions.length > 0 && !state.currentSessionId) {
            selectChatSession(state.chatSessions[0].id);
        }
    }

    function saveChatSessionsToLocal() {
        localStorage.setItem('app_chat_sessions', JSON.stringify(state.chatSessions));
    }

    function renderChatSessionsSidebar() {
        const container = document.getElementById('chat-sessions-list');
        if (!container) return;

        if (state.chatSessions.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 16px; color: var(--text-muted); font-size: 12px;">
                    Chưa có lịch sử chat. Bấm <strong>+ Chat Mới</strong> để bắt đầu!
                </div>
            `;
            return;
        }

        container.innerHTML = state.chatSessions.map(s => `
            <div class="session-item ${s.id === state.currentSessionId ? 'active' : ''}" data-id="${s.id}">
                <div class="session-title" title="${escapeHtml(s.title)}">
                    <i class="fa-regular fa-message"></i> ${escapeHtml(s.title)}
                </div>
                <button class="session-delete-btn" data-id="${s.id}" title="Xóa đoạn chat">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');

        container.querySelectorAll('.session-item').forEach(el => {
            el.addEventListener('click', (e) => {
                if (e.target.closest('.session-delete-btn')) return;
                const sid = el.getAttribute('data-id');
                selectChatSession(sid);
            });
        });

        container.querySelectorAll('.session-delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const sid = btn.getAttribute('data-id');
                if (confirm('Xóa đoạn trò chuyện này?')) {
                    deleteChatSession(sid);
                }
            });
        });
    }

    async function createNewChatSession() {
        if (state.backendOnline) {
            try {
                const res = await fetch(`${state.backendUrl}/api/v1/ai/sessions/new`, { method: 'POST' });
                if (res.ok) {
                    const newSess = await res.json();
                    state.currentSessionId = newSess.id;
                    await loadChatSessionsFromBackend();
                    selectChatSession(newSess.id);
                    return;
                }
            } catch(e) {}
        }

        // Local creation
        const newId = 'sess-local-' + Date.now();
        const nowStr = new Date().toLocaleDateString('vi-VN');
        const newSess = {
            id: newId,
            title: 'Cuộc trò chuyện mới',
            created_at: nowStr,
            updated_at: new Date().toISOString(),
            messages: [
                {
                    role: 'assistant',
                    content: 'Xin chào! Mình là **Trợ lý AI Trợ giảng**. Bạn muốn thắc mắc bài học gì hôm nay?'
                }
            ]
        };

        state.chatSessions.unshift(newSess);
        saveChatSessionsToLocal();
        state.currentSessionId = newId;
        renderChatSessionsSidebar();
        selectChatSession(newId);
    }

    async function deleteChatSession(sid) {
        if (state.backendOnline) {
            try {
                await fetch(`${state.backendUrl}/api/v1/ai/sessions/${sid}`, { method: 'DELETE' });
                await loadChatSessionsFromBackend();
            } catch(e) {}
        } else {
            state.chatSessions = state.chatSessions.filter(s => s.id !== sid);
            saveChatSessionsToLocal();
            renderChatSessionsSidebar();
        }

        if (state.currentSessionId === sid) {
            state.currentSessionId = state.chatSessions.length > 0 ? state.chatSessions[0].id : null;
            if (state.currentSessionId) {
                selectChatSession(state.currentSessionId);
            } else {
                createNewChatSession();
            }
        }
    }

    async function selectChatSession(sid) {
        state.currentSessionId = sid;
        renderChatSessionsSidebar();

        let sessionObj = state.chatSessions.find(s => s.id === sid);

        if (state.backendOnline) {
            try {
                const res = await fetch(`${state.backendUrl}/api/v1/ai/sessions/${sid}`);
                if (res.ok) {
                    sessionObj = await res.json();
                }
            } catch(e) {}
        }

        if (!sessionObj) return;

        const titleEl = document.getElementById('active-session-title');
        if (titleEl) titleEl.innerText = sessionObj.title || 'Trò chuyện AI';

        const msgContainer = document.getElementById('chat-messages');
        msgContainer.innerHTML = '';

        sessionObj.messages.forEach(m => {
            appendChatMessage(m.role === 'user' ? 'user' : 'ai', m.role === 'user' ? m.content : formatMarkdown(m.content));
        });

        state.chatHistory = sessionObj.messages.map(m => ({ role: m.role, content: m.content }));
    }

    async function sendChatMessage() {
        const inputEl = document.getElementById('ai-chat-input');
        const message = inputEl.value.trim();
        if (!message) return;

        if (!state.currentSessionId) {
            await createNewChatSession();
        }

        // Unique message IDs to prevent user message from being replaced by AI loading spinner
        const userMsgId = appendChatMessage('user', message);
        inputEl.value = '';

        const loadingMsgId = appendChatMessage('ai', '<i class="fa-solid fa-spinner fa-spin"></i> Trợ lý AI đang suy nghĩ...');

        if (state.backendOnline) {
            try {
                const res = await fetch(`${state.backendUrl}/api/v1/ai/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        session_id: state.currentSessionId,
                        message: message,
                        history: state.chatHistory
                    })
                });

                if (!res.ok) {
                    const errData = await res.json();
                    throw new Error(errData.detail || 'Lỗi server');
                }

                const data = await res.json();
                updateChatMessage(loadingMsgId, formatMarkdown(data.reply));

                // Hiển thị Eval Score badge nếu backend trả về
                if (data.eval && data.eval.score !== undefined) {
                    const evalEl = document.getElementById(loadingMsgId);
                    if (evalEl) {
                        const gradeColor = data.eval.grade === 'EXCELLENT' ? '#2dc653'
                            : data.eval.grade === 'GOOD' ? '#f4a261' : '#e74c3c';
                        const warningHtml = (data.eval.warnings || []).length > 0
                            ? `<span style="color:#e74c3c;font-size:11px;margin-left:8px;">
                               ⚠️ ${data.eval.warnings[0]}</span>` : '';
                        const badge = document.createElement('div');
                        badge.style.cssText = 'font-size:11px;margin-top:6px;opacity:0.7;display:flex;align-items:center;gap:4px;';
                        badge.innerHTML = `<span style="background:${gradeColor};color:#fff;border-radius:4px;padding:1px 7px;font-weight:700;">
                            Eval ${data.eval.score}/100</span>${warningHtml}`;
                        evalEl.querySelector('.msg-content')?.appendChild(badge);
                    }
                }
                
                // Refresh session sidebar title without wiping DOM messages
                const sessionsRes = await fetch(`${state.backendUrl}/api/v1/ai/sessions`);
                if (sessionsRes.ok) {
                    const sessData = await sessionsRes.json();
                    state.chatSessions = sessData.sessions || [];
                    renderChatSessionsSidebar();
                }

            } catch (err) {
                updateChatMessage(loadingMsgId, `⚠️ **Lỗi kết nối Backend:** ${err.message}`);
            }

        } else {
            // Local fallback persistence
            setTimeout(() => {
                const reply = generateLocalReply(message);
                updateChatMessage(loadingMsgId, formatMarkdown(reply));
                
                const sess = state.chatSessions.find(s => s.id === state.currentSessionId);
                if (sess) {
                    sess.messages.push({ role: 'user', content: message });
                    sess.messages.push({ role: 'assistant', content: reply });
                    if (sess.title === 'Cuộc trò chuyện mới') {
                        sess.title = message.substring(0, 30) + '...';
                    }
                    saveChatSessionsToLocal();
                    renderChatSessionsSidebar();
                }
            }, 500);
        }
    }

    function generateLocalReply(query) {
        const q_lower = query.toLowerCase();
        const matches = state.allData.filter(d => 
            d.question.toLowerCase().includes(q_lower) || 
            d.answer.toLowerCase().includes(q_lower) || 
            d.explanation.toLowerCase().includes(q_lower)
        );

        if (matches.length > 0) {
            const m = matches[0];
            return `### 💡 Tra cứu câu hỏi liên quan:\n- **Câu hỏi**: ${m.question}\n- **Đáp án chuẩn**: \`${m.answer}\`\n- **Giải thích**: ${m.explanation}\n- **Mẹo nhớ**: ${m.memory_hook}`;
        }
        return `Mình đã ghi nhận câu hỏi của bạn: **"${query}"**.\n\n*Hệ thống đang chạy chế độ Local Offline. Hãy bật Backend ` + "`python3 server.py`" + ` để AI trả lời sâu hơn nhé!*`;
    }

    function appendChatMessage(role, content) {
        const container = document.getElementById('chat-messages');
        // Add random suffix to guarantee 100% unique element IDs even if called synchronously
        const msgId = 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);
        
        const isUser = (role === 'user');
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${role}`;
        msgDiv.id = msgId;

        msgDiv.innerHTML = `
            <div class="msg-avatar">${isUser ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>'}</div>
            <div class="msg-content">${isUser ? escapeHtml(content) : content}</div>
        `;

        container.appendChild(msgDiv);
        container.scrollTop = container.scrollHeight;
        return msgId;
    }

    function updateChatMessage(msgId, content) {
        const msgDiv = document.getElementById(msgId);
        if (msgDiv) {
            const contentEl = msgDiv.querySelector('.msg-content');
            if (contentEl) contentEl.innerHTML = content;
        }
    }

    async function generateAiQuestions() {
        const topic = document.getElementById('gen-topic-input').value.trim();
        const category = document.getElementById('gen-category-select').value;
        const count = parseInt(document.getElementById('gen-count-select').value);
        const resultsContainer = document.getElementById('gen-results-container');

        if (!topic) {
            alert('Vui lòng nhập từ khóa hoặc chủ đề cần sinh câu hỏi!');
            return;
        }

        resultsContainer.innerHTML = `
            <div class="text-center" style="padding: 20px;">
                <i class="fa-solid fa-spinner fa-spin" style="font-size: 28px; color: var(--primary-color);"></i>
                <p style="margin-top: 10px; font-weight: 600;">Đang kết nối OpenAI LLM sinh ${count} câu hỏi mẫu...</p>
            </div>
        `;

        try {
            const res = await fetch(`${state.backendUrl}/api/v1/ai/generate-questions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic, category, count })
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.detail || 'Lỗi sinh câu hỏi');
            }

            const data = await res.json();
            const questions = data.questions || [];
            const evalReport = data.eval_report;

            resultsContainer.innerHTML = questions.map((q, idx) => `
                <div class="theory-item" style="border-left: 4px solid var(--accent-color);">
                    <div class="theory-item-header">
                        <span class="theory-cat-tag">${q.category_title || 'AI Generated'}</span>
                    </div>
                    <div class="theory-question">Câu ${idx + 1}: ${escapeHtml(q.question)}</div>
                    <div class="theory-answer">➜ Đáp án đúng: ${escapeHtml(q.answer)}</div>
                    ${q.options && q.options.length ? `<div style="font-size:12px;color:var(--text-muted);margin-top:6px;">
                        ${q.options.map((o,i) => `<span style="margin-right:12px;">${['A','B','C','D'][i]}. ${escapeHtml(o)}</span>`).join('')}
                    </div>` : ''}
                    <div class="theory-exp"><strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</div>
                    <div class="theory-hook">${escapeHtml(q.memory_hook)}</div>
                </div>
            `).join('');

            // Hiển thị Eval Report banner
            if (evalReport) {
                const passColor = parseInt(evalReport.pass_rate) >= 80 ? '#2dc653'
                    : parseInt(evalReport.pass_rate) >= 50 ? '#f4a261' : '#e74c3c';
                const issueHtml = (evalReport.issues || []).filter(i => i.index !== 'batch').slice(0,3)
                    .map(i => `<li>Câu ${i.index}: ${i.details[0]}</li>`).join('');
                const evalBanner = document.createElement('div');
                evalBanner.style.cssText = 'margin-top:16px;padding:14px 18px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-card);font-size:13px;';
                evalBanner.innerHTML = `
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                        <strong style="font-size:14px;">📊 Eval Report</strong>
                        <span style="background:${passColor};color:#fff;border-radius:4px;padding:2px 10px;font-weight:700;">
                            Pass Rate: ${evalReport.pass_rate}</span>
                        <span style="color:var(--text-muted);">${evalReport.passed}/${evalReport.total} câu đạt</span>
                        ${evalReport.fixed > 0 ? `<span style="color:#f4a261;">🔧 Đã tự fix: ${evalReport.fixed} câu</span>` : ''}
                    </div>
                    ${evalReport.answer_distribution ? `<div style="color:var(--text-muted);margin-bottom:6px;">
                        Phân phối đáp án: ${Object.entries(evalReport.answer_distribution).map(([k,v])=>`${k}:${v}`).join(' | ')}
                    </div>` : ''}
                    ${issueHtml ? `<ul style="color:#e74c3c;font-size:12px;margin:0;padding-left:18px;">${issueHtml}</ul>` : ''}
                `;
                resultsContainer.appendChild(evalBanner);
            }



            const addBtn = document.createElement('button');
            addBtn.className = 'btn btn-primary full-width margin-top';
            addBtn.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Thêm các câu hỏi AI này vào Ngân Hàng Học Tập (${questions.length} câu)`;
            addBtn.addEventListener('click', () => {
                questions.forEach(q => {
                    const newId = state.allData.length + 1;
                    state.allData.push({
                        id: newId,
                        question: q.question,
                        answer: q.answer,
                        options: q.options,
                        category: q.category,
                        category_title: q.category_title,
                        explanation: q.explanation,
                        memory_hook: q.memory_hook
                    });
                });
                alert(`Đã thêm thành công ${questions.length} câu hỏi mới vào ngân hàng! Tổng số câu hỏi hiện tại: ${state.allData.length}`);
                renderTheoryList();
                filterFlashcards();
            });

            resultsContainer.appendChild(addBtn);

        } catch (err) {
            resultsContainer.innerHTML = `
                <div class="text-center" style="padding: 20px; color: var(--danger-color);">
                    <i class="fa-solid fa-circle-exclamation" style="font-size: 32px;"></i>
                    <p style="margin-top: 10px;">Lỗi: ${err.message}</p>
                    <p style="font-size: 12px; color: var(--text-muted);">Hãy kiểm tra xem Backend đã nhận API chưa.</p>
                </div>
            `;
        }
    }

    // --- HELPER UTILS ---
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function formatMarkdown(text) {
        if (!text) return '';
        let formatted = escapeHtml(text);
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
        formatted = formatted.replace(/`([^`]+)`/g, '<code>$1</code>');
        formatted = formatted.replace(/\n/g, '<br>');
        return formatted;
    }
});
