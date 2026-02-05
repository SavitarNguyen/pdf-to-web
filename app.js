// SAT Practice Test - Interactive Web Application
// Main Application Logic

class SATQuizApp {
    constructor() {
        // State
        this.currentSection = 0;
        this.currentQuestion = 0;
        this.userAnswers = {};
        this.flaggedQuestions = {};
        this.notes = {};
        this.highlights = {};
        this.timeRemaining = 0;
        this.timerInterval = null;
        this.isReviewMode = false;
        this.highlightMode = false;
        this.isGoogleSignedIn = false;

        // Google API Config
        this.GOOGLE_CLIENT_ID = ''; // User needs to add their own
        this.GOOGLE_API_KEY = ''; // User needs to add their own
        this.DISCOVERY_DOCS = ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'];
        this.SCOPES = 'https://www.googleapis.com/auth/drive.file';

        // Initialize
        this.init();
    }

    init() {
        this.loadSavedProgress();
        this.bindEvents();
        this.renderSection();
        this.startTimer();
        this.initGoogleAPI();
    }

    // ==================== Data Management ====================

    getCurrentSection() {
        return testData.sections[this.currentSection];
    }

    getCurrentQuestionData() {
        const section = this.getCurrentSection();
        return section.questions[this.currentQuestion];
    }

    getSectionKey() {
        return this.getCurrentSection().id;
    }

    getQuestionKey() {
        return `${this.getSectionKey()}_q${this.currentQuestion + 1}`;
    }

    // ==================== Rendering ====================

    renderSection() {
        const section = this.getCurrentSection();

        // Update section indicator
        document.getElementById('sectionIndicator').textContent = section.name;
        document.getElementById('totalQuestions').textContent = section.totalQuestions;

        // Render question navigator
        this.renderQuestionNav();

        // Render current question
        this.renderQuestion();
    }

    renderQuestionNav() {
        const section = this.getCurrentSection();
        const grid = document.getElementById('questionGrid');
        grid.innerHTML = '';

        for (let i = 0; i < section.totalQuestions; i++) {
            const btn = document.createElement('button');
            btn.className = 'nav-btn';
            btn.textContent = i + 1;
            btn.dataset.index = i;

            // Check states
            const answerKey = `${this.getSectionKey()}_q${i + 1}`;
            if (i === this.currentQuestion) {
                btn.classList.add('current');
            }
            if (this.userAnswers[answerKey]) {
                btn.classList.add('answered');
            }
            if (this.flaggedQuestions[answerKey]) {
                btn.classList.add('flagged');
            }

            btn.addEventListener('click', () => this.goToQuestion(i));
            grid.appendChild(btn);
        }
    }

    renderQuestion() {
        const question = this.getCurrentQuestionData();
        const container = document.getElementById('questionContainer');
        const questionKey = this.getQuestionKey();

        let html = `
            <div class="question-header">
                <span class="question-number">Question ${this.currentQuestion + 1}</span>
                <button class="flag-btn ${this.flaggedQuestions[questionKey] ? 'flagged' : ''}" id="flagBtn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                        <line x1="4" y1="22" x2="4" y2="15"></line>
                    </svg>
                    ${this.flaggedQuestions[questionKey] ? 'Flagged' : 'Flag for Review'}
                </button>
            </div>
        `;

        // Render passage if exists
        if (question.passage) {
            html += `
                <div class="passage highlightable" data-key="${questionKey}_passage">
                    <div class="passage-title">Passage</div>
                    <div class="passage-text">${this.applyHighlights(question.passage, `${questionKey}_passage`)}</div>
                </div>
            `;
        }

        // Render table if exists
        if (question.table) {
            html += `
                <div class="passage">
                    <div class="passage-title">${question.table.title}</div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                ${question.table.headers.map(h => `<th>${h}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${question.table.rows.map(row => `
                                <tr>
                                    ${row.map(cell => `<td>${cell}</td>`).join('')}
                                </tr>
                            `).join('')}
                        </tbody>
                        ${question.table.source ? `<caption>${question.table.source}</caption>` : ''}
                    </table>
                </div>
            `;
        }

        // Render question text
        html += `
            <div class="question-text highlightable" data-key="${questionKey}_question">
                ${this.applyHighlights(question.question, `${questionKey}_question`)}
                ${question.prompt ? `<div class="question-prompt">${question.prompt}</div>` : ''}
            </div>
        `;

        // Render choices
        html += `<div class="choices">`;
        question.choices.forEach(choice => {
            const isSelected = this.userAnswers[questionKey] === choice.id;
            let choiceClass = 'choice';
            if (isSelected) choiceClass += ' selected';

            if (this.isReviewMode) {
                const correctAnswer = testData.answerKey[this.getSectionKey()][this.currentQuestion + 1];
                if (choice.id === correctAnswer) {
                    choiceClass += ' correct';
                } else if (isSelected && choice.id !== correctAnswer) {
                    choiceClass += ' incorrect';
                }
            }

            html += `
                <div class="${choiceClass}" data-choice="${choice.id}">
                    <span class="choice-marker">${choice.id}</span>
                    <span class="choice-text">${choice.text}</span>
                </div>
            `;
        });
        html += `</div>`;

        container.innerHTML = html;
        if (this.isReviewMode) {
            container.classList.add('review-mode');
        } else {
            container.classList.remove('review-mode');
        }

        // Update navigation
        document.getElementById('currentQuestion').textContent = this.currentQuestion + 1;

        // Update notes
        this.updateNotesTextarea();

        // Rebind choice events
        this.bindChoiceEvents();
        this.bindFlagEvent();
    }

    applyHighlights(text, key) {
        const highlightData = this.highlights[key];
        if (!highlightData || highlightData.length === 0) {
            return text;
        }

        // Sort highlights by start position in reverse order to apply from end to start
        const sorted = [...highlightData].sort((a, b) => b.start - a.start);

        let result = text;
        sorted.forEach(h => {
            const before = result.substring(0, h.start);
            const highlighted = result.substring(h.start, h.end);
            const after = result.substring(h.end);
            result = `${before}<mark class="highlight-${h.color}">${highlighted}</mark>${after}`;
        });

        return result;
    }

    // ==================== Event Binding ====================

    bindEvents() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());

        // Section selector
        document.getElementById('sectionIndicator').addEventListener('click', () => this.showSectionModal());

        // Notes panel
        document.getElementById('notesToggle').addEventListener('click', () => this.toggleNotes());
        document.getElementById('closeNotes').addEventListener('click', () => this.toggleNotes());
        document.getElementById('questionNotes').addEventListener('input', (e) => this.saveNote(e.target.value));

        // Notes tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchNotesTab(e.target.dataset.tab));
        });

        // Highlight mode
        document.getElementById('highlightToggle').addEventListener('click', () => this.toggleHighlightMode());

        // Text selection for highlighting
        document.addEventListener('mouseup', (e) => this.handleTextSelection(e));

        // Highlight toolbar buttons
        document.querySelectorAll('.highlight-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (btn.classList.contains('remove')) {
                    this.removeHighlight();
                } else {
                    this.applyHighlightColor(btn.dataset.color);
                }
            });
        });

        // Click outside highlight toolbar to hide
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.highlight-toolbar') && !e.target.closest('.highlightable')) {
                this.hideHighlightToolbar();
            }
        });

        // Google Drive
        document.getElementById('saveToGoogleDrive').addEventListener('click', () => this.handleDriveSave());
        document.getElementById('googleSignIn').addEventListener('click', () => this.signInToGoogle());
        document.getElementById('cancelAuth').addEventListener('click', () => this.hideDriveAuthModal());

        // Results modal
        document.getElementById('reviewAnswers').addEventListener('click', () => this.startReviewMode());
        document.getElementById('saveResults').addEventListener('click', () => this.handleDriveSave());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    bindChoiceEvents() {
        document.querySelectorAll('.choice').forEach(choice => {
            choice.addEventListener('click', () => {
                if (!this.isReviewMode) {
                    this.selectAnswer(choice.dataset.choice);
                }
            });
        });
    }

    bindFlagEvent() {
        document.getElementById('flagBtn').addEventListener('click', () => this.toggleFlag());
    }

    // ==================== Navigation ====================

    goToQuestion(index) {
        this.currentQuestion = index;
        this.renderQuestion();
        this.renderQuestionNav();
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.renderQuestion();
            this.renderQuestionNav();
        }
    }

    nextQuestion() {
        const section = this.getCurrentSection();
        if (this.currentQuestion < section.totalQuestions - 1) {
            this.currentQuestion++;
            this.renderQuestion();
            this.renderQuestionNav();
        } else {
            this.showResults();
        }
    }

    handleKeyboard(e) {
        if (e.target.tagName === 'TEXTAREA') return;

        switch(e.key) {
            case 'ArrowLeft':
                this.prevQuestion();
                break;
            case 'ArrowRight':
                this.nextQuestion();
                break;
            case 'a':
            case 'A':
                this.selectAnswer('A');
                break;
            case 'b':
            case 'B':
                this.selectAnswer('B');
                break;
            case 'c':
            case 'C':
                this.selectAnswer('C');
                break;
            case 'd':
            case 'D':
                this.selectAnswer('D');
                break;
            case 'f':
            case 'F':
                this.toggleFlag();
                break;
        }
    }

    // ==================== Answer Selection ====================

    selectAnswer(choiceId) {
        if (this.isReviewMode) return;

        const questionKey = this.getQuestionKey();
        this.userAnswers[questionKey] = choiceId;
        this.saveProgress();
        this.renderQuestion();
        this.renderQuestionNav();
    }

    toggleFlag() {
        const questionKey = this.getQuestionKey();
        this.flaggedQuestions[questionKey] = !this.flaggedQuestions[questionKey];
        this.saveProgress();
        this.renderQuestion();
        this.renderQuestionNav();
    }

    // ==================== Timer ====================

    startTimer() {
        const section = this.getCurrentSection();
        this.timeRemaining = section.timeLimit;
        this.updateTimerDisplay();

        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            if (this.timeRemaining <= 0) {
                this.stopTimer();
                this.showResults();
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        const timerEl = document.getElementById('timer');
        document.getElementById('timerDisplay').textContent = display;

        // Warning states
        timerEl.classList.remove('warning', 'danger');
        if (this.timeRemaining <= 60) {
            timerEl.classList.add('danger');
        } else if (this.timeRemaining <= 300) {
            timerEl.classList.add('warning');
        }
    }

    // ==================== Notes ====================

    toggleNotes() {
        const panel = document.getElementById('notesPanel');
        const btn = document.getElementById('notesToggle');
        panel.classList.toggle('open');
        btn.classList.toggle('active');
    }

    saveNote(text) {
        const questionKey = this.getQuestionKey();
        this.notes[questionKey] = text;
        this.saveProgress();
    }

    updateNotesTextarea() {
        const questionKey = this.getQuestionKey();
        const textarea = document.getElementById('questionNotes');
        textarea.value = this.notes[questionKey] || '';
    }

    switchNotesTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });

        const notesContent = document.querySelector('.notes-content');
        const allNotes = document.getElementById('allNotesContainer');

        if (tab === 'question') {
            notesContent.style.display = 'flex';
            allNotes.style.display = 'none';
        } else {
            notesContent.style.display = 'none';
            allNotes.style.display = 'block';
            this.renderAllNotes();
        }
    }

    renderAllNotes() {
        const container = document.getElementById('allNotesContainer');
        const noteEntries = Object.entries(this.notes).filter(([_, text]) => text.trim());

        if (noteEntries.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No notes yet</p>';
            return;
        }

        container.innerHTML = noteEntries.map(([key, text]) => {
            const [sectionId, qNum] = key.split('_q');
            return `
                <div class="note-item">
                    <div class="note-item-header">
                        <span>Question ${qNum}</span>
                        <button class="btn btn-icon" onclick="app.goToNoteQuestion('${key}')">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                                <polyline points="9,18 15,12 9,6"></polyline>
                            </svg>
                        </button>
                    </div>
                    <div class="note-item-text">${text}</div>
                </div>
            `;
        }).join('');
    }

    goToNoteQuestion(key) {
        const [sectionId, qNum] = key.split('_q');
        const sectionIndex = testData.sections.findIndex(s => s.id === sectionId);
        if (sectionIndex !== -1) {
            this.currentSection = sectionIndex;
            this.currentQuestion = parseInt(qNum) - 1;
            this.renderSection();
            this.switchNotesTab('question');
        }
    }

    // ==================== Highlighting ====================

    toggleHighlightMode() {
        this.highlightMode = !this.highlightMode;
        document.getElementById('highlightToggle').classList.toggle('active', this.highlightMode);

        if (this.highlightMode) {
            this.showToast('Highlight mode enabled. Select text to highlight.', 'info');
        }
    }

    handleTextSelection(e) {
        const selection = window.getSelection();
        const text = selection.toString().trim();

        if (!text || text.length < 2) {
            return;
        }

        const range = selection.getRangeAt(0);
        const container = range.commonAncestorContainer.parentElement;
        const highlightable = container.closest('.highlightable');

        if (!highlightable) {
            this.hideHighlightToolbar();
            return;
        }

        // Store selection info for applying highlight
        this.currentSelection = {
            text,
            range,
            key: highlightable.dataset.key,
            container: highlightable
        };

        // Position and show toolbar
        const rect = range.getBoundingClientRect();
        const toolbar = document.getElementById('highlightToolbar');
        toolbar.style.left = `${rect.left + (rect.width / 2) - 60}px`;
        toolbar.style.top = `${rect.top - 45 + window.scrollY}px`;
        toolbar.classList.add('visible');
    }

    hideHighlightToolbar() {
        document.getElementById('highlightToolbar').classList.remove('visible');
        this.currentSelection = null;
    }

    applyHighlightColor(color) {
        if (!this.currentSelection) return;

        const { text, key, container } = this.currentSelection;

        // Get the actual text content
        const fullText = container.querySelector('.passage-text, .question-text') || container;
        const textContent = fullText.textContent || fullText.innerText;

        // Find the position of the selected text
        const start = textContent.indexOf(text);
        if (start === -1) return;

        const end = start + text.length;

        // Store highlight
        if (!this.highlights[key]) {
            this.highlights[key] = [];
        }

        // Remove overlapping highlights
        this.highlights[key] = this.highlights[key].filter(h => {
            return h.end <= start || h.start >= end;
        });

        // Add new highlight
        this.highlights[key].push({ start, end, color, text });

        this.saveProgress();
        this.hideHighlightToolbar();
        this.renderQuestion();

        window.getSelection().removeAllRanges();
    }

    removeHighlight() {
        if (!this.currentSelection) return;

        const { text, key } = this.currentSelection;

        if (this.highlights[key]) {
            this.highlights[key] = this.highlights[key].filter(h => h.text !== text);
            this.saveProgress();
            this.renderQuestion();
        }

        this.hideHighlightToolbar();
        window.getSelection().removeAllRanges();
    }

    // ==================== Results ====================

    showResults() {
        this.stopTimer();

        const section = this.getCurrentSection();
        const sectionKey = this.getSectionKey();
        const answerKey = testData.answerKey[sectionKey];

        let correct = 0;
        let incorrect = 0;
        let skipped = 0;

        for (let i = 1; i <= section.totalQuestions; i++) {
            const userAnswer = this.userAnswers[`${sectionKey}_q${i}`];
            const correctAnswer = answerKey[i];

            if (!userAnswer) {
                skipped++;
            } else if (userAnswer === correctAnswer) {
                correct++;
            } else {
                incorrect++;
            }
        }

        const percentage = Math.round((correct / section.totalQuestions) * 100);

        document.getElementById('resultsSummary').innerHTML = `
            <div class="results-score">
                <div class="score-value">${percentage}%</div>
                <div class="score-label">${correct} out of ${section.totalQuestions} correct</div>
            </div>
            <div class="results-breakdown">
                <div class="breakdown-item">
                    <div class="breakdown-value correct">${correct}</div>
                    <div class="breakdown-label">Correct</div>
                </div>
                <div class="breakdown-item">
                    <div class="breakdown-value incorrect">${incorrect}</div>
                    <div class="breakdown-label">Incorrect</div>
                </div>
                <div class="breakdown-item">
                    <div class="breakdown-value skipped">${skipped}</div>
                    <div class="breakdown-label">Skipped</div>
                </div>
            </div>
        `;

        document.getElementById('resultsModal').classList.add('open');
    }

    startReviewMode() {
        this.isReviewMode = true;
        document.getElementById('resultsModal').classList.remove('open');
        this.currentQuestion = 0;
        this.renderQuestion();
        this.renderQuestionNav();
        this.showToast('Review mode: See correct answers highlighted in green', 'info');
    }

    // ==================== Section Selection ====================

    showSectionModal() {
        const list = document.getElementById('sectionList');
        list.innerHTML = testData.sections.map((section, index) => `
            <div class="section-item ${index === this.currentSection ? 'active' : ''}" data-index="${index}">
                <div>
                    <div class="section-name">${section.name}</div>
                    <div class="section-info">${section.totalQuestions} questions • ${Math.floor(section.timeLimit / 60)} minutes</div>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                    <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
            </div>
        `).join('');

        list.querySelectorAll('.section-item').forEach(item => {
            item.addEventListener('click', () => {
                this.switchSection(parseInt(item.dataset.index));
                document.getElementById('sectionModal').classList.remove('open');
            });
        });

        document.getElementById('sectionModal').classList.add('open');
    }

    switchSection(index) {
        this.stopTimer();
        this.currentSection = index;
        this.currentQuestion = 0;
        this.isReviewMode = false;
        this.renderSection();
        this.startTimer();
    }

    // ==================== Google Drive Integration ====================

    initGoogleAPI() {
        // Check if API keys are configured
        if (!this.GOOGLE_CLIENT_ID || !this.GOOGLE_API_KEY) {
            console.log('Google API not configured. Drive save will use local download.');
            return;
        }

        gapi.load('client:auth2', () => {
            gapi.client.init({
                apiKey: this.GOOGLE_API_KEY,
                clientId: this.GOOGLE_CLIENT_ID,
                discoveryDocs: this.DISCOVERY_DOCS,
                scope: this.SCOPES
            }).then(() => {
                this.isGoogleSignedIn = gapi.auth2.getAuthInstance().isSignedIn.get();
                gapi.auth2.getAuthInstance().isSignedIn.listen((isSignedIn) => {
                    this.isGoogleSignedIn = isSignedIn;
                });
            }).catch(err => {
                console.log('Google API init error:', err);
            });
        });
    }

    handleDriveSave() {
        if (!this.GOOGLE_CLIENT_ID || !this.GOOGLE_API_KEY) {
            // Fallback to local download
            this.downloadProgress();
            return;
        }

        if (!this.isGoogleSignedIn) {
            document.getElementById('driveAuthModal').classList.add('open');
        } else {
            this.saveToGoogleDrive();
        }
    }

    signInToGoogle() {
        gapi.auth2.getAuthInstance().signIn().then(() => {
            this.hideDriveAuthModal();
            this.saveToGoogleDrive();
        }).catch(err => {
            this.showToast('Failed to sign in to Google', 'error');
            console.error('Sign in error:', err);
        });
    }

    hideDriveAuthModal() {
        document.getElementById('driveAuthModal').classList.remove('open');
    }

    async saveToGoogleDrive() {
        const progressData = this.getProgressData();
        const content = JSON.stringify(progressData, null, 2);
        const filename = `SAT_Practice_Progress_${new Date().toISOString().split('T')[0]}.json`;

        const file = new Blob([content], { type: 'application/json' });
        const metadata = {
            name: filename,
            mimeType: 'application/json'
        };

        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
        form.append('file', file);

        try {
            const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
                method: 'POST',
                headers: new Headers({
                    'Authorization': 'Bearer ' + gapi.auth.getToken().access_token
                }),
                body: form
            });

            if (response.ok) {
                this.showToast('Progress saved to Google Drive!', 'success');
            } else {
                throw new Error('Upload failed');
            }
        } catch (err) {
            console.error('Drive save error:', err);
            this.showToast('Failed to save to Drive. Downloading locally...', 'error');
            this.downloadProgress();
        }
    }

    downloadProgress() {
        const progressData = this.getProgressData();
        const content = JSON.stringify(progressData, null, 2);
        const filename = `SAT_Practice_Progress_${new Date().toISOString().split('T')[0]}.json`;

        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast('Progress downloaded!', 'success');
    }

    getProgressData() {
        return {
            timestamp: new Date().toISOString(),
            testInfo: testData.testInfo,
            currentSection: this.currentSection,
            currentQuestion: this.currentQuestion,
            userAnswers: this.userAnswers,
            flaggedQuestions: this.flaggedQuestions,
            notes: this.notes,
            highlights: this.highlights,
            timeRemaining: this.timeRemaining
        };
    }

    // ==================== Local Storage ====================

    saveProgress() {
        const data = this.getProgressData();
        localStorage.setItem('satQuizProgress', JSON.stringify(data));
    }

    loadSavedProgress() {
        const saved = localStorage.getItem('satQuizProgress');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.currentSection = data.currentSection || 0;
                this.currentQuestion = data.currentQuestion || 0;
                this.userAnswers = data.userAnswers || {};
                this.flaggedQuestions = data.flaggedQuestions || {};
                this.notes = data.notes || {};
                this.highlights = data.highlights || {};

                // Only restore time if it's recent (within last hour)
                const savedTime = new Date(data.timestamp);
                const now = new Date();
                if (now - savedTime < 3600000 && data.timeRemaining) {
                    this.timeRemaining = data.timeRemaining;
                }
            } catch (e) {
                console.error('Error loading saved progress:', e);
            }
        }
    }

    // ==================== Toast Notifications ====================

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="toast-message">${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize the app
const app = new SATQuizApp();
