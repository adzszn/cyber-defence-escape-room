let currentPuzzle = 0; // Keep track of the current puzzle

const puzzles = [
    {
        type: "phishing",
        question: "Click the 'Report Spam' button to proceed.",
        options: [
            { label: "Click Here", isCorrect: false },
            { label: "Report Spam", isCorrect: true }
        ],
        next: "password",
    },
    {
        type: "password",
        question: "Enter the correct passphrase to continue.",
        answer: "SECURE!",
        next: "mfa",
    },
    {
        type: "mfa",
        question: "Solve the CAPTCHA: What’s 3 + 4?",
        answer: "7",
        next: "malware",
    },
    {
        type: "malware",
        question: "Click the malicious node to quarantine it.",
        options: [
            { label: "192.168.1.10", isCorrect: true },
            { label: "192.168.1.15", isCorrect: false }
        ],
        next: "end",
    }
];

// Display the current puzzle
function loadPuzzle() {
    const puzzle = puzzles[currentPuzzle];
    const puzzleContainer = document.getElementById("puzzle-container");
    const feedback = document.getElementById("feedback");
    
    puzzleContainer.innerHTML = "";
    feedback.innerHTML = "";
    
    if (puzzle.type === "phishing") {
        // Phishing Puzzle
        puzzleContainer.innerHTML = `<p>${puzzle.question}</p>`;
        puzzle.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.innerHTML = option.label;
            button.onclick = () => checkAnswer(option.isCorrect);
            puzzleContainer.appendChild(button);
        });
    } else if (puzzle.type === "password") {
        // Password Puzzle
        puzzleContainer.innerHTML = `<p>${puzzle.question}</p><input type="text" id="password-input" /><br><button onclick="checkPassword()">Submit</button>`;
    } else if (puzzle.type === "mfa") {
        // MFA Puzzle (Captcha)
        puzzleContainer.innerHTML = `<p>${puzzle.question}</p><input type="text" id="captcha-input" /><br><button onclick="checkCaptcha()">Submit</button>`;
    } else if (puzzle.type === "malware") {
        // Malware Puzzle
        puzzleContainer.innerHTML = `<p>${puzzle.question}</p>`;
        puzzle.options.forEach((option) => {
            const button = document.createElement("button");
            button.innerHTML = option.label;
            button.onclick = () => checkAnswer(option.isCorrect);
            puzzleContainer.appendChild(button);
        });
    }
}

// Check the answer
function checkAnswer(isCorrect) {
    const feedback = document.getElementById("feedback");
    if (isCorrect) {
        feedback.innerHTML = "Correct! Proceeding to next puzzle...";
        document.getElementById("next-btn").style.display = "inline-block";
    } else {
        feedback.innerHTML = "Incorrect, try again!";
        document.getElementById("next-btn").style.display = "none";
    }
}

// Check the password
function checkPassword() {
    const input = document.getElementById("password-input").value;
    if (input === puzzles[currentPuzzle].answer) {
        document.getElementById("feedback").innerHTML = "Correct password! Proceeding...";
        document.getElementById("next-btn").style.display = "inline-block";
    } else {
        document.getElementById("feedback").innerHTML = "Incorrect password, try again!";
        document.getElementById("next-btn").style.display = "none";
    }
}

// Check the CAPTCHA
function checkCaptcha() {
    const input = document.getElementById("captcha-input").value;
    if (input === puzzles[currentPuzzle].answer) {
        document.getElementById("feedback").innerHTML = "Correct! Proceeding to next puzzle...";
        document.getElementById("next-btn").style.display = "inline-block";
    } else {
        document.getElementById("feedback").innerHTML = "Incorrect, try again!";
        document.getElementById("next-btn").style.display = "none";
    }
}

// Proceed to next puzzle
function nextPuzzle() {
    currentPuzzle++;
    if (currentPuzzle < puzzles.length) {
        loadPuzzle();
        document.getElementById("next-btn").style.display = "none";
    } else {
        document.getElementById("feedback").innerHTML = "Congratulations, you’ve completed the Cyber Defence Escape Room!";
        document.getElementById("next-btn").style.display = "none";
    }
}

// Start the game
loadPuzzle();
