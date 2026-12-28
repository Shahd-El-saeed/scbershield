// ==================================
// 1. Dark Mode
// ==================================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    function applyTheme(isLight) {
        document.body.classList.toggle("light-mode", isLight);
        themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
    }

    applyTheme(localStorage.getItem("theme") === "light");

    themeBtn.addEventListener("click", function () {
        const isLight = !document.body.classList.contains("light-mode");
        applyTheme(isLight);
        localStorage.setItem("theme", isLight ? "light" : "dark");
    });
}
// ==================================
// 2. Password Strength Checker
// ==================================

const passwordInput = document.getElementById("passwordInput");
const checkPassword = document.getElementById("checkPassword");
const passwordResult = document.getElementById("passwordResult");

if (checkPassword) {

    checkPassword.addEventListener("click", function () {

        const password = passwordInput.value;

        let score = 0;

        if (password.length >= 8) {
            score++;
        }

        if (/[A-Z]/.test(password)) {
            score++;
        }

        if (/[a-z]/.test(password)) {
            score++;
        }

        if (/[0-9]/.test(password)) {
            score++;
        }

        if (/[^A-Za-z0-9]/.test(password)) {
            score++;
        }

        if (password.length === 0) {
            passwordResult.textContent =
                "Please enter a sample password.";
        }

        else if (score <= 2) {
            passwordResult.textContent =
                "Weak Password";
        }

        else if (score <= 4) {
            passwordResult.textContent =
                "Medium Password";
        }

        else {
            passwordResult.textContent =
                "Strong Password";
        }
const fill = document.getElementById("strengthFill");
if (fill) {
    fill.style.width = (score * 20) + "%";
    fill.style.background =
        score <= 2 ? "#ef4444" : score <= 4 ? "#facc15" : "#4ade80";
}
    });

}


// ==================================
// 3. Security Quiz
// ==================================

const quizBox = document.getElementById("quizBox");

if (quizBox) {
    const questions = [
        { q: "What should you do if you receive a suspicious email?", options: ["Open all its links", "Verify the sender and avoid suspicious links", "Share your password"], answer: 1 },
        { q: "Which password is the strongest?", options: ["12345678", "shahd2006", "T7#kLp!92xQz"], answer: 2 },
        { q: "What is phishing?", options: ["A fake message that tricks you into sharing private information", "A fast internet connection", "A type of antivirus"], answer: 0 },
        { q: "What does ransomware do?", options: ["Speeds up your computer", "Locks your files and demands payment", "Deletes spam emails"], answer: 1 },
        { q: "Is it safe to use the same password on every site?", options: ["Yes, it is easier to remember", "Only for social media", "No, use a different one for each account"], answer: 2 }
    ];

    let current = 0;
    let score = 0;

    function showQuestion() {
        const item = questions[current];
        quizBox.innerHTML = "<h3>Question " + (current + 1) + " of " + questions.length + "</h3><p>" + item.q + "</p>";
        item.options.forEach(function (text, index) {
            const btn = document.createElement("button");
            btn.className = "btn";
            btn.textContent = text;
            btn.style.display = "block";
            btn.style.margin = "10px 0";
            btn.addEventListener("click", function () { choose(index); });
            quizBox.appendChild(btn);
        });
    }

    function choose(index) {
        if (index === questions[current].answer) score++;
        current++;
        if (current < questions.length) showQuestion(); else showResult();
    }

    function showResult() {
        quizBox.innerHTML = "<h3>Your score: " + score + " / " + questions.length + "</h3>";
        const again = document.createElement("button");
        again.className = "btn";
        again.textContent = "Try Again";
        again.addEventListener("click", function () { current = 0; score = 0; showQuestion(); });
        quizBox.appendChild(again);
    }

    showQuestion();
}


// ==================================
// 4. Contact Form Validation
// ==================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");
        const formSuccess = document.getElementById("formSuccess");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";

        let valid = true;

        if (name === "") {

            nameError.textContent = "Name is required.";
            valid = false;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            emailError.textContent = "Email is required.";
            valid = false;

        }

        else if (!emailPattern.test(email)) {

            emailError.textContent = "Enter a valid email.";
            valid = false;

        }

        if (message === "") {

            messageError.textContent = "Message is required.";
            valid = false;

        }

        if (valid) {

            formSuccess.textContent =
                "Your message passed validation!";

            contactForm.reset();

        }

    });

}
