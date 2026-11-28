// Film club quiz. Wrapped in a function so its names never clash with final.js.
(function () {
  const questions = [
    { q: 'Which was the first full-length animated feature film from Disney?',
      options: ['Snow White and the Seven Dwarfs', 'Pinocchio', 'Bambi', 'Cinderella'],
      answer: 0, note: 'It premiered in 1937.' },
    { q: 'Which film was the first feature with synchronized spoken dialogue?',
      options: ['Metropolis', 'The Jazz Singer', 'Modern Times', 'Casablanca'],
      answer: 1, note: 'The Jazz Singer, 1927, ended the silent era.' },
    { q: 'Who directed The Matrix?',
      options: ['Christopher Nolan', 'James Cameron', 'The Wachowskis', 'Ridley Scott'],
      answer: 2, note: 'Lana and Lilly Wachowski, 1999.' },
    { q: 'By the Academy’s definition, a short film runs for at most how long?',
      options: ['10 minutes', '25 minutes', '40 minutes', '90 minutes'],
      answer: 2, note: '40 minutes or less, credits included.' },
    { q: 'In which year did Disney’s Frozen come out?',
      options: ['2010', '2013', '2016', '2019'],
      answer: 1, note: 'Frozen premiered in 2013.' }
  ];

  const els = {
    quizArea: document.getElementById('quiz-area'),
    resultArea: document.getElementById('result-area'),
    progressText: document.getElementById('progress-text'),
    barFill: document.getElementById('bar-fill'),
    score: document.getElementById('score'),
    question: document.getElementById('question'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    nextBtn: document.getElementById('next-btn'),
    resultTitle: document.getElementById('result-title'),
    resultText: document.getElementById('result-text'),
    restartBtn: document.getElementById('restart-btn')
  };
  if (!els.quizArea) return; // not on the quiz page

  let current = 0;
  let score = 0;

  function showQuestion() {
    const item = questions[current];
    els.progressText.textContent = `Question ${current + 1} of ${questions.length}`;
    els.barFill.style.width = `${(current / questions.length) * 100}%`;
    els.score.textContent = `Score: ${score}`;
    els.question.textContent = item.q;
    els.feedback.textContent = '';
    els.nextBtn.hidden = true;
    els.options.innerHTML = '';

    item.options.forEach((text, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = text;
      btn.addEventListener('click', () => answer(index));
      els.options.appendChild(btn);
    });
  }

  function answer(chosen) {
    const item = questions[current];
    const buttons = els.options.querySelectorAll('.option-btn');
    buttons.forEach(b => (b.disabled = true)); // one try per question
    buttons[item.answer].classList.add('correct');

    if (chosen === item.answer) {
      score++;
      els.feedback.textContent = `Correct! ${item.note}`;
    } else {
      buttons[chosen].classList.add('wrong');
      els.feedback.textContent = `Not quite. ${item.note}`;
    }

    els.score.textContent = `Score: ${score}`;
    els.nextBtn.textContent = current === questions.length - 1 ? 'See result' : 'Next question';
    els.nextBtn.hidden = false;
    els.nextBtn.focus();
  }

  function showResult() {
    els.barFill.style.width = '100%';
    els.quizArea.hidden = true;
    els.resultArea.hidden = false;
    els.resultTitle.textContent = `You scored ${score} out of ${questions.length}`;
    if (score === questions.length) els.resultText.textContent = 'Perfect! You could run the club.';
    else if (score >= 3) els.resultText.textContent = 'Nice work. You are ready for movie night.';
    else els.resultText.textContent = 'Time for a few more movie nights. Try again!';
    els.restartBtn.focus();
  }

  function restart() {
    current = 0;
    score = 0;
    els.resultArea.hidden = true;
    els.quizArea.hidden = false;
    showQuestion();
  }

  els.nextBtn.addEventListener('click', () => {
    current++;
    if (current < questions.length) showQuestion();
    else showResult();
  });
  els.restartBtn.addEventListener('click', restart);

  showQuestion();
})();