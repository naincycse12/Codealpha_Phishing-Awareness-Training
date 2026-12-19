
const questions = [
    {
        question: "1. What is phishing?",
        options: [
            "A type of computer hardware",
            "A cyber attack to steal information",
            "A programming language",
            "A computer game"
        ],
        answer: 1
    },

    {
        question: "2. What should you do with a suspicious link?",
        options: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify it",
            "Enter your password"
        ],
        answer: 2
    },

    {
        question: "3. What is Smishing?",
        options: [
            "Phishing through SMS messages",
            "Phishing through websites",
            "A computer virus",
            "A secure password"
        ],
        answer: 0
    },

    {
        question: "4. What is an OTP?",
        options: [
            "An online game",
            "A one-time password",
            "A website address",
            "An email attachment"
        ],
        answer: 1
    },

    {
        question: "5. How can you protect your account?",
        options: [
            "Share your password",
            "Click unknown links",
            "Use two-factor authentication",
            "Use the same password everywhere"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("result").textContent = "";

    document.getElementById("options").innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;

        button.onclick = () => checkAnswer(index);

        document.getElementById("options").appendChild(button);
    });

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
        ? "See Final Score"
        : "Next Question";
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;

    if (selected === correct) {
        score++;
        document.getElementById("result").textContent =
            "Correct! Well done.";
    } else {
        document.getElementById("result").textContent =
            "Incorrect. Correct answer: " +
            questions[currentQuestion].options[correct];
    }

    document.querySelectorAll("#options button").forEach(
        button => button.disabled = true
    );
}

function nextQuestion() {
    if (!answered) {
        document.getElementById("result").textContent =
            "Please select an answer first.";
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    document.getElementById("question").textContent =
        "Quiz Completed!";

    document.getElementById("options").innerHTML = "";

    document.getElementById("result").textContent =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("next-btn").textContent =
        "Restart Quiz";

    document.getElementById("next-btn").onclick = restartQuiz;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("next-btn").onclick = nextQuestion;

    loadQuestion();
}

loadQuestion();
