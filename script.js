// DOM ELEMENTS
const startScreen = document.getElementById('start_screen');
const quizScreen = document.getElementById('quiz_screen');
const resultScreen = document.getElementById('result_screen');
const startButton = document.getElementById('start_button');
const questionText = document.getElementById('question_text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final_score');
const maxScoreSpan = document.getElementById('max_score');
const resultMessage = document.getElementById('result_message');
const restartButton = document.getElementById('restart_btn');
const progressBar  = document.getElementById('progress');


const quizQuestions =[
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false },
            { text: "Paris", correct: true },
            { text: "Rome", correct: false }
        ],
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },    
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ],
    },
    {
        question: "Who wrote 'To Kill a Mockingbird'?",
        answers: [
            { text: "Harper Lee", correct: true },  
            { text: "Mark Twain", correct: false },
            { text: "Ernest Hemingway", correct: false },
            { text: "F. Scott Fitzgerald", correct: false }
        ],
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            { text: "Ag", correct: false },
            { text: "Au", correct: true },
            { text: "Gd", correct: false },
            { text: "Go", correct: false }
        ],
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answers: [
            { text: "China", correct: false },
            { text: "Japan", correct: true },
            { text: "South Korea", correct: false },
            { text: "Thailand", correct: false }
        ],
    },
    {
        question: "What is the smallest prime number?",
        answers: [
            { text: "0", correct: false },
            { text: "1", correct: false },
            { text: "2", correct: true },
            { text: "3", correct: false }
        ],
    },
    {
        question: "Who painted the Mona Lisa?", 
        answers: [
            { text: "Vincent van Gogh", correct: false },
            { text: "Pablo Picasso", correct: false },
            { text: "Leonardo da Vinci", correct: true },
            { text: "Michelangelo", correct: false }
        ],
    },
    {
        question: "What is the largest mammal?",
        answers: [
            { text: "Elephant", correct: false },       
            { text: "Blue Whale", correct: true },
            { text: "Giraffe", correct: false },
            { text: "Hippopotamus", correct: false }
        ],
    },
    {
        question: "Which language is primarily spoken in Brazil?",
        answers: [
            { text: "Spanish", correct: false },
            { text: "Portuguese", correct: true },
            { text: "French", correct: false },
            { text: "English", correct: false }
        ],    
    }
]

//QUIZ
let currentQuestionIndex = 0;
let score =0;
let answersDisabled = true;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

function startQuiz() {
    console.log("quiz started");
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;
    progressBar.style.width = "0%";

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent  + "%";

    questionText.textContent = currentQuestion.question;
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach((answer, index) => {
        const answerButton = document.createElement("button");
        answerButton.textContent = answer.text;
        answerButton.classList.add("answer_btn");
        answerButton.dataset.correct = answer.correct;
        answerButton.addEventListener("click", selectAnswer);
        answersContainer.appendChild(answerButton);
    });
}

function selectAnswer(event) {
    if (answersDisabled) return;

    answersDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else {
            button.classList.add("incorrect");
        }
    });
    
if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
}
setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}, 1000);
}

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");   
    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;
    if (percentage==100){
        resultMessage.textContent = "Perfect Score! Excellent work!";
    }
    else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You have a good grasp of the material.";
    }
    else if (percentage >= 50) {
        resultMessage.textContent = "Not bad! You have a decent understanding, but there's room for improvement.";
    }
    else {
    resultMessage.textContent = "Keep practicing! You can do better.";
    }
}


function restartQuiz() {
    resultScreen.classList.remove("active");
    // console.log("quiz restarted");

    startQuiz();
}