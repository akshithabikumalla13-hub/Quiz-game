const questions = [
    {
        type: "single",
        question: "What is 5 + 3?",
        answers: [
            { text: "6", correct: false },
            { text: "8", correct: true },
            { text: "10", correct: false }
        ]
    },
    {
        type: "multi",
        question: "Select even numbers:",
        answers: [
            { text: "2", correct: true },
            { text: "3", correct: false },
            { text: "4", correct: true },
            { text: "5", correct: false }
        ]
    },
    {
        type: "fill",
        question: "HTML stands for ____",
        correctAnswer: "hypertext markup language"
    },
    {
        type: "single",
        question: "Which is a programming language?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true }
        ]
    },
    {
        type: "multi",
        question: "Select fruits:",
        answers: [
            { text: "Apple", correct: true },
            { text: "Carrot", correct: false },
            { text: "Banana", correct: true },
            { text: "Potato", correct: false }
        ]
    },
    {
        type: "fill",
        question: "The capital of France is ____",
        correctAnswer: "paris"
    }
];

let currentIndex = 0;
let score = 0;

const startScreen = document.getElementById("startScreen");
const quizContainer = document.querySelector(".quiz-container");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

// START QUIZ
function startQuiz() {
    startScreen.classList.add("hide");
    quizContainer.classList.remove("hide");
    showQuestion();
}

function showQuestion() {
    answersEl.innerHTML = "";
    let q = questions[currentIndex];
    questionEl.innerText = q.question;

    if (q.type === "single") {
        q.answers.forEach(answer => {
            let btn = document.createElement("button");
            btn.innerText = answer.text;
            btn.onclick = () => selectSingle(btn, answer.correct);
            answersEl.appendChild(btn);
        });
    }

    else if (q.type === "multi") {
        q.answers.forEach(answer => {
            let label = document.createElement("label");
            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";

            label.appendChild(checkbox);
            label.append(" " + answer.text);
            answersEl.appendChild(label);
            answersEl.appendChild(document.createElement("br"));
        });
    }

    else if (q.type === "fill") {
        let input = document.createElement("input");
        input.type = "text";
        input.id = "fillAnswer";
        input.placeholder = "Type your answer...";
        answersEl.appendChild(input);
    }
}

// SINGLE
function selectSingle(button, correct) {
    if (correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    Array.from(answersEl.children).forEach(btn => {
        btn.disabled = true;
    });
}

// NEXT
nextBtn.onclick = () => {
    let q = questions[currentIndex];

    if (q.type === "multi") {
        let checkboxes = answersEl.querySelectorAll("input");
        let correct = true;

        checkboxes.forEach((cb, i) => {
            if (cb.checked !== q.answers[i].correct) {
                correct = false;
            }
        });

        if (correct) score++;
    }

    if (q.type === "fill") {
        let userAns = document.getElementById("fillAnswer").value.toLowerCase();
        if (userAns === q.correctAnswer) {
            score++;
        }
    }

    currentIndex++;

    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        quizContainer.classList.add("hide");
        document.getElementById("result").classList.remove("hide");
        document.getElementById("score").innerText = score + "/" + questions.length;
    }
};

// RESTART
function restart() {
    location.reload();
}
function rate(stars) {
    let allStars = document.querySelectorAll("#rating span");

    allStars.forEach((star, index) => {
        if (index < stars) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });

    let msg = "";

    if (stars == 5) msg = "Awesome!";
    else if (stars == 4) msg = "Great!";
    else if (stars == 3) msg = "Good!";
    else if (stars == 2) msg = "Okay!";
    else msg = "Needs improvement!";

    document.getElementById("feedbackMsg").innerText = msg;
}