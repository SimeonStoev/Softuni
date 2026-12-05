document.addEventListener('DOMContentLoaded', solve);

function solve() {
  //TODO
  let questionCount = 1;
  let answers = [];
  const correctAnswers = ["onclick", "JSON.stringify()", "A programming API for HTML and XML documents"];
  const liButtonsEls = document.querySelectorAll("section ul li");
  liButtonsEls.forEach(li => {
    li.addEventListener("click", handleAnswerButonClick);
  });

  function handleAnswerButonClick(event) {
    answers.push(event.target.textContent);
    questionCount++;

    event.target.parentElement.parentElement.classList.add("hidden");
    const nextQuestion = document.querySelector(`section:nth-of-type(${questionCount})`);

    if (nextQuestion) {
      nextQuestion.classList.remove("hidden");
    } else {
      showResults();
    }
  }

  function filterCorrectAnswers(answers, pattern) {
    let correctAnswers = [];
    for (let i = 0; i < answers.length; i++) {
      if (answers[i] === pattern[i]) {
        correctAnswers.push(answers[i]);
      }
    }
    return correctAnswers;
  }

  function showResults() {
    const resultEl = document.getElementById("results");
    const corrects = filterCorrectAnswers(answers, correctAnswers);

    if (corrects.length === correctAnswers.length) {
      resultEl.textContent = "You are recognized as top JavaScript fan!";
    } else if (corrects.length === 1) {
      resultEl.textContent = `You have ${corrects.length} right answer`
    } else {
      resultEl.textContent = `You have ${corrects.length} right answers`;
    }
  }
}