const quizData = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language",
    ],
    answer: "HyperText Markup Language",
  },
  {
    question:
      "2. Which property is used to change the background color in CSS?",
    options: [
      "bgcolor",
      "background-color",
      "color-background",
      "backgroundStyle",
    ],
    answer: "background-color",
  },
  {
    question: "3. Inside which HTML element do we put JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: "<script>",
  },
  {
    question: "4. How do you write 'Hello World' in an alert box?",
    options: [
      "alert('Hello World');",
      "msg('Hello World');",
      "prompt('Hello World');",
      "alertBox('Hello World');",
    ],
    answer: "alert('Hello World');",
  },
  {
    question:
      "5. Which operator is used to assign a value to a variable in JavaScript?",
    options: ["-", "x", "=", "=="],
    answer: "=",
  },
  {
    question: "6. What will `console.log(typeof null)` output?",
    options: ["null", "undefined", "object", "string"],
    answer: "object",
  },
  {
    question: "7. Which method adds a new element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "8. What will be the output of `console.log(2 + '2')`?",
    options: ["4", "'22'", "NaN", "Error"],
    answer: "'22'",
  },
  {
    question: "9. Which statement can stop a loop in JavaScript?",
    options: ["exit", "stop", "break", "return"],
    answer: "break",
  },
  {
    question: "10. What is the correct syntax to link a CSS file in HTML?",
    options: [
      "<style src='style.css'>",
      "<link rel='stylesheet' href='style.css'>",
      "<css link='style.css'>",
      "<stylesheet>style.css</stylesheet>",
    ],
    answer: "<link rel='stylesheet' href='style.css'>",
  },
];

const question = document.getElementById("question");
const option = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");

let index = 0;

function loadQuestion() {
  let currentQuestion = quizData[index];
  question.innerText = currentQuestion.question;
  option.forEach((btn, i) => {
    btn.innerText = currentQuestion.options[i];
    btn.onclick = () => checkAnswer(btn, currentQuestion.answer);
    btn.style.backgroundColor = "";
    btn.disabled = false;
  });
}

function checkAnswer(btn, correctanswer) {
  let currentQuestion = quizData[index];
  option.forEach((btn) => {
    if (btn.innerText === correctanswer) {
      btn.style.backgroundColor = "green";
    } else {
      btn.style.backgroundColor = "red";
    }
  });
}

nextBtn.addEventListener("click", () => {
  index++;
  loadQuestion();
});
loadQuestion();
