const verbsData = [
    { base: "be", past: "was", participle: "been", ipa: "/biː/", meaning: "To exist or live", meaning_vi: "Thì, là, ở" },
    { base: "become", past: "became", participle: "become", ipa: "/bɪˈkʌm/", meaning: "To begin to be", meaning_vi: "Trở nên, trở thành" },
    { base: "begin", past: "began", participle: "begun", ipa: "/bɪˈɡɪn/", meaning: "To start doing something", meaning_vi: "Bắt đầu" },
    { base: "break", past: "broke", participle: "broken", ipa: "/breɪk/", meaning: "To separate into pieces", meaning_vi: "Làm vỡ, bẻ gãy" },
    { base: "bring", past: "brought", participle: "brought", ipa: "/brɪŋ/", meaning: "To come with something", meaning_vi: "Mang đến" },
    { base: "build", past: "built", participle: "built", ipa: "/bɪld/", meaning: "To construct something", meaning_vi: "Xây dựng" },
    { base: "buy", past: "bought", participle: "bought", ipa: "/baɪ/", meaning: "To get something by paying", meaning_vi: "Mua" },
    { base: "catch", past: "caught", participle: "caught", ipa: "/kætʃ/", meaning: "To stop and hold moving object", meaning_vi: "Bắt lấy, tóm lấy" },
    { base: "choose", past: "chose", participle: "chosen", ipa: "/t tʃuːz/", meaning: "To pick one from options", meaning_vi: "Chọn, lựa chọn" },
    { base: "come", past: "came", participle: "come", ipa: "/kʌm/", meaning: "To move toward speaker", meaning_vi: "Đến, tới" },
    { base: "cost", past: "cost", participle: "cost", ipa: "/kɒst/", meaning: "To require payment", meaning_vi: "Trị giá, có giá là" },
    { base: "cut", past: "cut", participle: "cut", ipa: "/kʌt/", meaning: "To divide with sharp tool", meaning_vi: "Cắt, chặt" },
    { base: "do", past: "did", participle: "done", ipa: "/duː/", meaning: "To perform an action", meaning_vi: "Làm" },
    { base: "draw", past: "drew", participle: "drawn", ipa: "/drɔː/", meaning: "To make picture with pen", meaning_vi: "Vẽ, kéo" },
    { base: "drink", past: "drank", participle: "drunk", ipa: "/drɪŋk/", meaning: "To swallow liquid", meaning_vi: "Uống" },
    { base: "drive", past: "drove", participle: "driven", ipa: "/draɪv/", meaning: "To operate a vehicle", meaning_vi: "Lái xe" },
    { base: "eat", past: "ate", participle: "eaten", ipa: "/iːt/", meaning: "To consume food", meaning_vi: "Ăn" },
    { base: "fall", past: "fell", participle: "fallen", ipa: "/fɔːl/", meaning: "To drop down", meaning_vi: "Rơi, ngã" },
    { base: "feel", past: "felt", participle: "felt", ipa: "/fiːl/", meaning: "To experience emotion/sensation", meaning_vi: "Cảm thấy" },
    { base: "fight", past: "fought", participle: "fought", ipa: "/faɪt/", meaning: "To struggle against", meaning_vi: "Chiến đấu, đánh nhau" },
    { base: "find", past: "found", participle: "found", ipa: "/faɪnd/", meaning: "To discover something", meaning_vi: "Tìm thấy" },
    { base: "fly", past: "flew", participle: "flown", ipa: "/flaɪ/", meaning: "To move through air", meaning_vi: "Bay" },
    { base: "forget", past: "forgot", participle: "forgotten", ipa: "/fəˈɡɛt/", meaning: "To fail to remember", meaning_vi: "Quên" },
    { base: "get", past: "got", participle: "gotten", ipa: "/ɡɛt/", meaning: "To receive or obtain", meaning_vi: "Được, nhận được" },
    { base: "give", past: "gave", participle: "given", ipa: "/ɡɪv/", meaning: "To hand over something", meaning_vi: "Cho, tặng" },
    { base: "go", past: "went", participle: "gone", ipa: "/ɡəʊ/", meaning: "To travel or move", meaning_vi: "Đi" },
    { base: "grow", past: "grew", participle: "grown", ipa: "/ɡrəʊ/", meaning: "To increase in size", meaning_vi: "Mọc, trồng, lớn lên" },
    { base: "have", past: "had", participle: "had", ipa: "/hæv/", meaning: "To possess or hold", meaning_vi: "Có" },
    { base: "hear", past: "heard", participle: "heard", ipa: "/hɪə/", meaning: "To perceive sound", meaning_vi: "Nghe" },
    { base: "hide", past: "hid", participle: "hidden", ipa: "/haɪd/", meaning: "To put out of sight", meaning_vi: "Trốn, che giấu" },
    { base: "hit", past: "hit", participle: "hit", ipa: "/hɪt/", meaning: "To strike forcefully", meaning_vi: "Đánh, đụng" },
    { base: "hold", past: "held", participle: "held", ipa: "/həʊld/", meaning: "To grasp or carry", meaning_vi: "Cầm, giữ" },
    { base: "hurt", past: "hurt", participle: "hurt", ipa: "/hɜːt/", meaning: "To cause pain", meaning_vi: "Làm đau" },
    { base: "keep", past: "kept", participle: "kept", ipa: "/kiːp/", meaning: "To retain possession", meaning_vi: "Giữ" },
    { base: "know", past: "knew", participle: "known", ipa: "/nəʊ/", meaning: "To be aware of", meaning_vi: "Biết" },
    { base: "leave", past: "left", participle: "left", ipa: "/liːv/", meaning: "To go away from", meaning_vi: "Rời đi, bỏ lại" },
    { base: "let", past: "let", participle: "let", ipa: "/lɛt/", meaning: "To allow", meaning_vi: "Cho phép" },
    { base: "lose", past: "lost", participle: "lost", ipa: "/luːz/", meaning: "To cease to have", meaning_vi: "Mất, thua" },
    { base: "make", past: "made", participle: "made", ipa: "/meɪk/", meaning: "To create or produce", meaning_vi: "Chế tạo, làm" },
    { base: "meet", past: "met", participle: "met", ipa: "/miːt/", meaning: "To come into presence of", meaning_vi: "Gặp, gặp gỡ" },
    { base: "pay", past: "paid", participle: "paid", ipa: "/peɪ/", meaning: "To give money for goods", meaning_vi: "Trả tiền" },
    { base: "put", past: "put", participle: "put", ipa: "/pʊt/", meaning: "To place something", meaning_vi: "Đặt, để" },
    { base: "read", past: "read", participle: "read", ipa: "/riːd/", meaning: "To look at and comprehend", meaning_vi: "Đọc" },
    { base: "run", past: "ran", participle: "run", ipa: "/rʌn/", meaning: "To move fast on feet", meaning_vi: "Chạy" },
    { base: "say", past: "said", participle: "said", ipa: "/seɪ/", meaning: "To speak words", meaning_vi: "Nói" },
    { base: "see", past: "saw", participle: "seen", ipa: "/siː/", meaning: "To perceive with eyes", meaning_vi: "Nhìn thấy" },
    { base: "sell", past: "sold", participle: "sold", ipa: "/sɛl/", meaning: "To exchange for money", meaning_vi: "Bán" },
    { base: "send", past: "sent", participle: "sent", ipa: "/sɛnd/", meaning: "To dispatch something", meaning_vi: "Gửi đi" },
    { base: "sing", past: "sang", participle: "sung", ipa: "/sɪŋ/", meaning: "To make musical sounds", meaning_vi: "Hát" },
    { base: "sit", past: "sat", participle: "sat", ipa: "/sɪt/", meaning: "To be in seated position", meaning_vi: "Ngồi" },
    { base: "sleep", past: "slept", participle: "slept", ipa: "/sliːp/", meaning: "To rest in unconscious state", meaning_vi: "Ngủ" },
    { base: "speak", past: "spoke", participle: "spoken", ipa: "/spiːk/", meaning: "To talk", meaning_vi: "Nói (phát biểu)" },
    { base: "spend", past: "spent", participle: "spent", ipa: "/spɛnd/", meaning: "To pay out money/time", meaning_vi: "Tiêu xài, dành thời gian" },
    { base: "stand", past: "stood", participle: "stood", ipa: "/stænd/", meaning: "To be upright on feet", meaning_vi: "Đứng" },
    { base: "steal", past: "stole", participle: "stolen", ipa: "/stiːl/", meaning: "To take without permission", meaning_vi: "Ăn cắp" },
    { base: "swim", past: "swam", participle: "swum", ipa: "/swɪm/", meaning: "To move through water", meaning_vi: "Bơi" },
    { base: "take", past: "took", participle: "taken", ipa: "/teɪk/", meaning: "To capture or acquire", meaning_vi: "Cầm, lấy" },
    { base: "teach", past: "taught", participle: "taught", ipa: "/tiːtʃ/", meaning: "To give instruction", meaning_vi: "Dạy học" },
    { base: "tell", past: "told", participle: "told", ipa: "/tɛl/", meaning: "To communicate info", meaning_vi: "Kể, bảo" },
    { base: "think", past: "thought", participle: "thought", ipa: "/θɪŋk/", meaning: "To have an opinion", meaning_vi: "Suy nghĩ" },
    { base: "throw", past: "threw", participle: "thrown", ipa: "/θrəʊ/", meaning: "To propel through air", meaning_vi: "Ném, quăng" },
    { base: "understand", past: "understood", participle: "understood", ipa: "/ʌndəˈstænd/", meaning: "To comprehend", meaning_vi: "Hiểu" },
    { base: "wear", past: "wore", participle: "worn", ipa: "/wɛə/", meaning: "To have on body", meaning_vi: "Mặc, đeo" },
    { base: "win", past: "won", participle: "won", ipa: "/wɪn/", meaning: "To be victorious", meaning_vi: "Thắng" },
    { base: "write", past: "wrote", participle: "written", ipa: "/raɪt/", meaning: "To mark symbols on paper", meaning_vi: "Viết" }
]; // Add more if needed. Total 60+ common irregular verbs.

const SESSION_SIZE = 2; // Testing mode: 2 words per game

class Game {
    constructor() {
        this.sessionWords = [];
        this.currentIndex = 0;
        this.score = 0;
        this.theme = 'dark';
        this.lang = 'en'; // default language

        // DOM Elements
        this.screens = {
            start: document.getElementById('start-screen'),
            intro: document.getElementById('intro-screen'),
            game: document.getElementById('game-screen'),
            result: document.getElementById('result-screen')
        };

        // Bindings
        document.getElementById('start-btn').addEventListener('click', () => this.startSession());
        document.getElementById('intro-audio-btn').addEventListener('click', () => this.playAudio());
        document.getElementById('restart-btn').addEventListener('click', () => this.resetGame());
        document.getElementById('hint-btn').addEventListener('click', () => this.useHint());
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
        document.getElementById('lang-toggle').addEventListener('click', () => this.toggleLanguage());

        // Physical Keyboard Support
        document.addEventListener('keydown', (e) => {
            if (this.screens.game.classList.contains('active')) {
                const char = e.key.toUpperCase();
                if (/^[A-Z]$/.test(char)) {
                    this.handleGuess(char);
                }
            } else if (this.screens.intro.classList.contains('active')) {
                // Intro interactions
                if (e.code === 'Space' || e.key === ' ') {
                    e.preventDefault(); // Prevent scrolling
                    this.startGameplay('p2');
                }
            } else if (this.screens.result.classList.contains('active')) {
                // Result screen interactions
                if (e.code === 'Space' || e.key === ' ') {
                    e.preventDefault();
                    this.resetGame();
                }
            }
        });
    }

    resetGame() {
        this.score = 0;
        this.currentIndex = 0;
        this.showScreen('start');
    }

    startSession() {
        // Randomly select 30 words
        const shuffled = [...verbsData].sort(() => 0.5 - Math.random());
        this.sessionWords = shuffled.slice(0, SESSION_SIZE);
        this.currentIndex = 0;
        this.score = 0;
        this.startRound();
    }

    startRound() {
        if (this.currentIndex >= this.sessionWords.length) {
            this.endSession();
            return;
        }

        const word = this.sessionWords[this.currentIndex];

        // Setup Intro Content
        document.getElementById('intro-v1').innerText = word.base;
        document.getElementById('intro-ipa').innerText = word.ipa;
        document.getElementById('intro-base-meaning').innerText = this.lang === 'en' ? word.meaning : word.meaning_vi;

        this.showScreen('intro');
    }

    startGameplay(phase = 'p2') {
        const word = this.sessionWords[this.currentIndex];
        this.gamePhase = phase;

        // Setup Game Logic
        this.currentAnswer = (phase === 'p2' ? word.past : word.participle).toUpperCase();
        this.pointer = 0; // Points to the next letter to guess (0-based)
        this.lives = 6;
        this.hintUsed = false;

        // Update Progress UI
        document.getElementById('current-word-idx').innerText = this.currentIndex + 1;
        document.getElementById('total-words-val').innerText = SESSION_SIZE;

        this.showScreen('game');
        this.updateGameState();

        document.getElementById('hint-msg').classList.add('hidden');
        document.getElementById('hint-btn').disabled = false;

        // Reset Hangman GUI
        document.querySelectorAll('.body-part').forEach(part => part.classList.add('hidden-part'));
    }

    playAudio() {
        const word = this.sessionWords[this.currentIndex];
        const utterance = new SpeechSynthesisUtterance(word.base);
        utterance.lang = 'en-US';
        speechSynthesis.speak(utterance);
    }

    updateGameState() {
        // Update Score & Lives UI
        document.getElementById('score').innerText = this.score;
        document.getElementById('lives').innerText = this.lives;

        // Update Word Display - Sequential Visualization
        const displayContainer = document.getElementById('word-display');
        displayContainer.innerHTML = '';

        // Loop through full answer length
        for (let i = 0; i < this.currentAnswer.length; i++) {
            if (i < this.pointer) {
                // Already guessed correctly
                displayContainer.innerHTML += `<span class="guessed-char">${this.currentAnswer[i]}</span>`;
            } else if (i === this.pointer) {
                // Current target - Add a "target" class for styling (e.g. blinking underline)
                displayContainer.innerHTML += `<span class="target-char">_</span>`;
            } else {
                // Future letters
                displayContainer.innerHTML += `<span>_</span>`;
            }
        }

        if (this.pointer >= this.currentAnswer.length) {
            this.handleWin();
        } else if (this.lives <= 0) {
            this.handleLoss();
        }
    }

    handleWin() {
        if (this.winScheduled) return;
        this.winScheduled = true;

        const displayContainer = document.getElementById('word-display');
        // Greenify
        displayContainer.innerHTML = this.currentAnswer.split('').map(c => `<span style="color:var(--success-color)">${c}</span>`).join('');

        setTimeout(() => {
            this.winScheduled = false;
            this.score++;

            if (this.gamePhase === 'p2') {
                // Move to P3 for same word
                this.startGameplay('p3');
            } else {
                // Move to next word (Back to intro)
                this.currentIndex++;
                this.startRound();
            }
        }, 1200);
    }

    handleLoss() {
        if (this.lossScheduled) return;
        this.lossScheduled = true;

        const displayContainer = document.getElementById('word-display');
        // Show correct answer in red
        displayContainer.innerHTML = this.currentAnswer.split('').map(c => `<span style="color:var(--danger-color)">${c}</span>`).join('');

        setTimeout(() => {
            this.lossScheduled = false;

            if (this.gamePhase === 'p2') {
                // Move to P3 for same word even if failed P2
                this.startGameplay('p3');
            } else {
                // Move to next word
                this.currentIndex++;
                this.startRound();
            }
        }, 2000);
    }

    endSession() {
        document.getElementById('final-score-val').innerText = this.score;
        document.getElementById('total-score-val').innerText = SESSION_SIZE * 2;
        this.showScreen('result');
    }

    handleGuess(char) {
        if (this.lives <= 0 || this.pointer >= this.currentAnswer.length) return;

        char = char.toUpperCase();
        const correctChar = this.currentAnswer[this.pointer];

        if (char === correctChar) {
            // Correct logic
            this.pointer++;
        } else {
            // Wrong logic
            this.lives--;
            this.drawHangmanPart();
        }

        this.updateGameState();
    }

    drawHangmanPart() {
        const parts = ['part-head', 'part-body', 'part-arm-l', 'part-arm-r', 'part-leg-l', 'part-leg-r'];
        const partIndex = 6 - this.lives - 1;
        if (partIndex >= 0 && partIndex < parts.length) {
            document.getElementById(parts[partIndex]).classList.remove('hidden-part');
        }
    }

    useHint() {
        if (this.hintUsed || this.lives <= 1 || this.pointer >= this.currentAnswer.length) return;

        // Sequential Hint: Just solve the current pointer
        // No randomization needed, we must solve left-to-right.

        const correctChar = this.currentAnswer[this.pointer];

        // Auto-solve current position
        this.pointer++;

        this.lives--;
        this.hintUsed = true;
        document.getElementById('hint-btn').disabled = true;
        document.getElementById('hint-msg').innerText = "Hint used! -1 Life";
        document.getElementById('hint-msg').classList.remove('hidden');

        this.drawHangmanPart();
        this.updateGameState();
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        this.screens[screenName].classList.add('active');
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        document.body.classList.toggle('light-mode');
        const icon = document.querySelector('#theme-toggle i');
        icon.className = this.theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }

    toggleLanguage() {
        this.lang = this.lang === 'en' ? 'vi' : 'en';
        document.getElementById('lang-toggle').innerText = this.lang.toUpperCase();

        // Update current intro screen if visible
        if (this.screens.intro.classList.contains('active')) {
            const word = this.sessionWords[this.currentIndex];
            document.getElementById('intro-base-meaning').innerText = this.lang === 'en' ? word.meaning : word.meaning_vi;
        }
    }
}

// Initialize Game
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});
