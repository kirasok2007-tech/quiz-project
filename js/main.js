const questions = [
    {question: "Сколько байт в одном килобайте?", options: ["1000", "1024", "100", "8"], answer: 1},
    {question: "Какой HTML-тег используется для создания абзаца?", options: ["<h1>", "<div>", "<p>", "<a>"], answer: 2},
    {question: "Самая большая планета Солнечной системы?", options: ["Земля", "Сатурн", "Марс", "Юпитер"], answer: 3},
    {question: "Какого цвета нет в радуге?", options: ["Красный", "Коричневый", "Зеленый", "Синий"], answer: 1},
    {question: "Что означает аббревиатура CSS?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"], answer: 0},
    {question: "Какой язык программирования работает прямо в браузере?", options: ["Python", "C++", "JavaScript", "Java"], answer: 2},
    {question: "Сколько материков на Земле?", options: ["5", "6", "7", "4"], answer: 1},
    {question: "Какой тег делает текст жирным в HTML?", options: ["<i>", "<br>", "<strong>", "<u>"], answer: 2},
    {question: "Столица Японии?", options: ["Сеул", "Пекин", "Киото", "Токио"], answer: 3},
    {question: "Сколько дней в високосном году?", options: ["365", "366", "364", "367"], answer: 1}
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const progressBar = document.getElementById("progress-bar");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const scoreSpan = document.getElementById("score");
const totalSpan = document.getElementById("total");

// Функция для отображения вопроса
function loadQuestion() {
    answersContainer.innerHTML = "";

    let progress = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = progress + "%";

    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;

    for (let i = 0; i < currentQuestion.options.length; i++) {
        let btn = document.createElement("button");
        btn.innerText = currentQuestion.options[i];
        btn.className = "answer-btn";
                
        btn.onclick = function() { 
            checkAnswer(i, btn); 
        };
                
        answersContainer.appendChild(btn);
    }
}

// Функция для проверки ответа
function checkAnswer(selectedIndex, buttonClicked) {
    let currentQuestion = questions[currentQuestionIndex];
    let allButtons = answersContainer.getElementsByClassName("answer-btn");

    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].disabled = true;
                
        if (i === currentQuestion.answer) {
            allButtons[i].classList.add("correct");
        }
    }

    if (selectedIndex === currentQuestion.answer) {
        score++;
    } else {
        buttonClicked.classList.add("wrong");
    }


    setTimeout(function() {
        currentQuestionIndex++;
                
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// Функция для показа финального экрана
function showResult() {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    scoreSpan.innerText = score;
    totalSpan.innerText = questions.length;
}

// Функция для рестарта (привязана к кнопке на финальном экране)
function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    quizContainer.style.display = "block";
    resultContainer.style.display = "none";
    loadQuestion();
}

loadQuestion();