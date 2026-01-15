// アプリケーションの状態管理
let currentLang = 'ja';
let currentSection = 'rules';
let currentQuizIndex = 0;
let quizScore = 0;
let totalQuizzes = 0;
let selectedOption = null;

// DOMの読み込み完了後に初期化
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// アプリケーションの初期化
function initializeApp() {
    // 言語切り替えボタンのイベントリスナー
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            switchLanguage(lang);
        });
    });

    // ナビゲーションボタンのイベントリスナー
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            switchSection(section);
        });
    });

    // クイズボタンのイベントリスナー
    const submitBtn = document.getElementById('quiz-submit');
    const nextBtn = document.getElementById('quiz-next');

    if (submitBtn) {
        submitBtn.addEventListener('click', submitQuizAnswer);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', loadNextQuiz);
    }

    // 初期クイズをロード
    loadQuiz();
}

// 言語切り替え
function switchLanguage(lang) {
    currentLang = lang;

    // 言語ボタンのアクティブ状態を更新
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });

    // ページ内のテキストを更新
    updatePageText();

    // クイズをリロード
    if (currentSection === 'quiz') {
        resetQuiz();
        loadQuiz();
    }
}

// セクション切り替え
function switchSection(section) {
    currentSection = section;

    // ナビゲーションボタンのアクティブ状態を更新
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === section) {
            btn.classList.add('active');
        }
    });

    // セクションの表示を更新
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });

    const activeSection = document.getElementById(`${section}-section`);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    // クイズセクションに切り替えた場合はリセット
    if (section === 'quiz') {
        resetQuiz();
        loadQuiz();
    }
}

// ページ内のテキストを更新
function updatePageText() {
    const trans = translations[currentLang];

    // 各要素のテキストを更新
    Object.keys(trans).forEach(key => {
        if (key !== 'quizzes') {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = trans[key];
            }
        }
    });
}

// クイズをロード
function loadQuiz() {
    const trans = translations[currentLang];
    const quizzes = trans.quizzes;

    if (!quizzes || quizzes.length === 0) {
        return;
    }

    // 総クイズ数を更新
    if (totalQuizzes === 0) {
        totalQuizzes = quizzes.length;
    }

    // 現在のクイズを取得
    const currentQuiz = quizzes[currentQuizIndex];

    // 問題文を表示
    const questionElement = document.getElementById('quiz-question');
    if (questionElement) {
        questionElement.textContent = `${currentQuizIndex + 1}. ${currentQuiz.question}`;
    }

    // オプションを表示
    const optionsContainer = document.getElementById('quiz-options');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';

        currentQuiz.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.classList.add('quiz-option');
            optionDiv.textContent = option;
            optionDiv.dataset.index = index;

            optionDiv.addEventListener('click', () => {
                selectOption(index);
            });

            optionsContainer.appendChild(optionDiv);
        });
    }

    // スコアを更新
    updateScore();

    // 結果を非表示
    const resultElement = document.getElementById('quiz-result');
    if (resultElement) {
        resultElement.classList.remove('show', 'correct', 'incorrect');
    }

    // ボタンの状態をリセット
    document.getElementById('quiz-submit').style.display = 'inline-block';
    document.getElementById('quiz-next').style.display = 'none';
    document.getElementById('quiz-submit').disabled = true;

    // 選択をリセット
    selectedOption = null;
}

// オプションを選択
function selectOption(index) {
    // すでに回答済みの場合は選択できない
    const options = document.querySelectorAll('.quiz-option');
    if (options[0].classList.contains('disabled')) {
        return;
    }

    // 選択状態を更新
    selectedOption = index;

    options.forEach(option => {
        option.classList.remove('selected');
    });

    options[index].classList.add('selected');

    // 送信ボタンを有効化
    document.getElementById('quiz-submit').disabled = false;
}

// クイズの回答を送信
function submitQuizAnswer() {
    if (selectedOption === null) {
        return;
    }

    const trans = translations[currentLang];
    const quizzes = trans.quizzes;
    const currentQuiz = quizzes[currentQuizIndex];
    const correctAnswer = currentQuiz.correct;

    // オプションを無効化
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(option => {
        option.classList.add('disabled');
    });

    // 正誤判定
    const isCorrect = selectedOption === correctAnswer;

    if (isCorrect) {
        quizScore++;
        options[selectedOption].classList.add('correct');
        showResult(true);
    } else {
        options[selectedOption].classList.add('incorrect');
        options[correctAnswer].classList.add('correct');
        showResult(false, currentQuiz.options[correctAnswer]);
    }

    // スコアを更新
    updateScore();

    // ボタンの表示を切り替え
    document.getElementById('quiz-submit').style.display = 'none';
    document.getElementById('quiz-next').style.display = 'inline-block';
}

// 結果を表示
function showResult(isCorrect, correctAnswer = null) {
    const trans = translations[currentLang];
    const resultElement = document.getElementById('quiz-result');

    if (resultElement) {
        resultElement.classList.add('show');

        if (isCorrect) {
            resultElement.classList.add('correct');
            resultElement.textContent = trans['quiz-correct'];
        } else {
            resultElement.classList.add('incorrect');
            resultElement.textContent = trans['quiz-incorrect'] + correctAnswer;
        }
    }
}

// 次のクイズをロード
function loadNextQuiz() {
    const trans = translations[currentLang];
    const quizzes = trans.quizzes;

    currentQuizIndex++;

    // すべてのクイズが終了した場合
    if (currentQuizIndex >= quizzes.length) {
        showFinalScore();
        return;
    }

    loadQuiz();
}

// 最終スコアを表示
function showFinalScore() {
    const trans = translations[currentLang];
    const percentage = Math.round((quizScore / totalQuizzes) * 100);

    const questionElement = document.getElementById('quiz-question');
    const optionsContainer = document.getElementById('quiz-options');
    const resultElement = document.getElementById('quiz-result');

    if (questionElement) {
        questionElement.textContent = currentLang === 'ja'
            ? `クイズ完了！あなたのスコアは ${quizScore}/${totalQuizzes} (${percentage}%)です。`
            : currentLang === 'en'
            ? `Quiz Complete! Your score is ${quizScore}/${totalQuizzes} (${percentage}%).`
            : `测验完成！您的得分是 ${quizScore}/${totalQuizzes} (${percentage}%)。`;
    }

    if (optionsContainer) {
        optionsContainer.innerHTML = '';
    }

    if (resultElement) {
        resultElement.classList.remove('show', 'correct', 'incorrect');
    }

    // リスタートボタンを表示
    const submitBtn = document.getElementById('quiz-submit');
    const nextBtn = document.getElementById('quiz-next');

    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline-block';
    nextBtn.textContent = currentLang === 'ja'
        ? 'もう一度挑戦'
        : currentLang === 'en'
        ? 'Try Again'
        : '再次挑战';

    // 次のクリックでリセット
    nextBtn.onclick = () => {
        resetQuiz();
        loadQuiz();
        nextBtn.onclick = loadNextQuiz;
        nextBtn.textContent = trans['quiz-next'];
    };
}

// クイズをリセット
function resetQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    selectedOption = null;
}

// スコアを更新
function updateScore() {
    const trans = translations[currentLang];
    const scoreText = document.getElementById('score-text');
    const scoreValue = document.getElementById('score-value');

    if (scoreText) {
        scoreText.textContent = trans['score-text'];
    }

    if (scoreValue) {
        scoreValue.textContent = `${quizScore}/${totalQuizzes}`;
    }
}
