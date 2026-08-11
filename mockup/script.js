const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
reveals.forEach(element => observer.observe(element));

const progressBar = document.querySelector('#progressBar');
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
}
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const answerButton = document.querySelector('.answer-btn');
const answerPanel = document.querySelector('#answerPanel');
answerButton.addEventListener('click', () => {
  const opening = answerPanel.hidden;
  answerPanel.hidden = !opening;
  answerButton.setAttribute('aria-expanded', String(opening));
  answerButton.querySelector('span').textContent = opening ? '−' : '＋';
});

document.querySelector('#quizForm').addEventListener('submit', event => {
  event.preventDefault();
  const selected = new FormData(event.currentTarget).get('quiz');
  const result = document.querySelector('#quizResult');
  result.className = 'quiz-result';
  if (!selected) {
    result.textContent = 'まずはひとつ選んでみてください。';
    return;
  }
  const correct = selected === 'b';
  result.classList.add(correct ? 'correct' : 'wrong');
  result.textContent = correct
    ? '正解。高い酸、赤い果実、繊細なタンニンが代表的です。'
    : '惜しい。答えは B。色は比較的淡く、高い酸と赤い果実が特徴です。';
});
