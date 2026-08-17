const questions = [
  {
    question: 'JavaScriptで変数を宣言するキーワードではないものはどれ？',
    choices: ['let', 'var', 'int', 'const'],
    answer: 2,
  },
  {
    question: '配列に要素を追加するメソッドはどれ？',
    choices: ['push', 'pop', 'shift', 'unshift'],
    answer: 0,
  },
  {
    question: '厳密等価演算子はどれ？',
    choices: ['==', '=', '===', '!=='],
    answer: 2,
  },
  {
    question: 'varとletの違いとして正しいのはどれ？',
    choices: [
      'varはブロックスコープ、letは関数スコープ',
      'varは関数スコープ、letはブロックスコープ',
      '違いはない',
      'letは再代入できない',
    ],
    answer: 1,
  },
  {
    question: '=== と == の違いはどれ？',
    choices: [
      '===は型変換せずに比較する',
      '==は型変換せずに比較する',
      'どちらも同じ挙動',
      '===は値のみ、==は型のみを比較する',
    ],
    answer: 0,
  },
  {
    question: 'typeof null の結果はどれ？',
    choices: ['null', 'undefined', 'boolean', 'object'],
    answer: 3,
  },
  {
    question: '配列の各要素を変換して新しい配列を作るメソッドはどれ',
    choices: ['forEach', 'map', 'filter', 'reduce'],
    answer: 1,
  },
  {
    question: 'HTMLファイルにJavaScriptを埋め込むときに使うタグの名前は？',
    choices: ['<js></js>', '<h1></h1>', '<script></script>', '<body></body>'],
    answer: 2,
  },
  {
    question:
      'JavaScriptで変数や定数を宣言する時に使用することができる名前はどれか？',
    choices: ['apple-pie', 'scoreCount', '1people', 'const'],
    answer: 1,
  },
  {
    question: '「Hello」は何型か？',
    choices: ['number型', 'float型', 'string型', 'int型'],
    answer: 2,
  },
  {
    question: 'データの型を返す演算子はどれか？',
    choices: ['typeof', 'type', 'data', 'dataType'],
    answer: 0,
  },
];

const progressEl = document.getElementById('progress');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const answerEl = document.querySelector('.answer');
const nextBtn = document.getElementById('next-button');
const quizContainerEl = document.querySelector('.quiz-container');
const scoreBodyEl = document.querySelector('.score-body');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-button');

let current = 0;
let correctCount = 0;

function renderQuestion() {
  progressEl.textContent = `${current + 1}問目 / 全${questions.length}問`;
  questionEl.textContent = questions[current].question;

  // 選択肢の中身を空にする
  choicesEl.innerHTML = '';

  // button要素を作って中身に選択肢を入れていく
  questions[current].choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.textContent = choice;
    choicesEl.appendChild(button);

    // クリックされたら実行する関数
    button.addEventListener('click', () => {
      checkAnswer(index);
    });
  });
}

function checkAnswer(selectedIndex) {
  if (selectedIndex === questions[current].answer) {
    feedbackEl.textContent = '正解！';
    correctCount++;
    feedbackEl.classList.add('correct');
  } else {
    feedbackEl.textContent =
      '不正解...正解は' +
      questions[current].choices[questions[current].answer] +
      'でした！';
    feedbackEl.classList.add('wrong');
  }

  answerEl.classList.remove('hidden');

  // 一度答えを選んだら他のボタンはクリックできないようにする
  choicesEl.querySelectorAll('button').forEach((button) => {
    button.disabled = true;
  });
}

// 次へボタンの処理
nextBtn.addEventListener('click', () => {
  current++;
  if (current > questions.length - 1) {
    showResult();
  } else {
    answerEl.classList.add('hidden');
    feedbackEl.classList.remove('correct', 'wrong');
    renderQuestion();
  }
});

function showResult() {
  quizContainerEl.classList.add('hidden');
  scoreBodyEl.classList.remove('hidden');

  scoreEl.textContent = `${questions.length}問中${correctCount}問正解でした！`;
}

restartBtn.addEventListener('click', () => {
  current = 0;
  correctCount = 0;
  quizContainerEl.classList.remove('hidden');
  scoreBodyEl.classList.add('hidden');
  answerEl.classList.add('hidden');
  renderQuestion();
});

renderQuestion();
