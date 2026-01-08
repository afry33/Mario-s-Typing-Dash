const typingText = document.querySelector(".typing-text p");
const inputField = document.querySelector(".input-field");
const timeTag = document.querySelector(".time span b");
const mistakeTag = document.querySelector(".mistake span");
const wpmTag = document.querySelector(".wpm span");
const cpmTag = document.querySelector(".cpm span");
const tryAgainBtn = document.querySelector("button");

const scoreBoard = document.querySelector(".score-board");
const finalWpm = document.querySelector(".final-wpm");
const finalCpm = document.querySelector(".final-cpm");
const finalMistakes = document.querySelector(".final-mistakes");

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;

function randomParagraph() {
    typingText.innerHTML = "";
    charIndex = 0;
    mistakes = 0;
    timeLeft = maxTime;
    isTyping = false;

    timeTag.innerText = timeLeft;
    mistakeTag.innerText = 0;
    wpmTag.innerText = 0;
    cpmTag.innerText = 0;
    inputField.value = "";

    scoreBoard.classList.add("hidden");
    tryAgainBtn.classList.remove("blink");

    let randIndex = Math.floor(Math.random() * paragraphs.length);
    paragraphs[randIndex].split("").forEach(char => {
        typingText.innerHTML += `<span>${char}</span>`;
    });

    typingText.querySelector("span").classList.add("active");
    clearInterval(timer);
}

function initTyping() {
    const characters = typingText.querySelectorAll("span");
    let typedChar = inputField.value[charIndex];

    if (!isTyping) {
        timer = setInterval(initTimer, 1000);
        isTyping = true;
    }

    if (typedChar == null) {
        if (charIndex > 0) {
            charIndex--;
            if (characters[charIndex].classList.contains("incorrect")) {
                mistakes--;
            }
            characters[charIndex].classList.remove("correct", "incorrect");
        }
    } else {
        if (characters[charIndex].innerText === typedChar) {
            characters[charIndex].classList.add("correct");
        } else {
            characters[charIndex].classList.add("incorrect");
            mistakes++;
        }
        charIndex++;
    }

    characters.forEach(span => span.classList.remove("active"));
    if (charIndex < characters.length) {
        characters[charIndex].classList.add("active");
    }

    mistakeTag.innerText = mistakes;

    let cpm = charIndex - mistakes;
    let wpm = Math.round(((cpm / 5) / (maxTime - timeLeft)) * 60);

    cpmTag.innerText = cpm < 0 ? 0 : cpm;
    wpmTag.innerText = (wpm === Infinity || wpm < 0) ? 0 : wpm;
}

function initTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeTag.innerText = timeLeft;
    } else {
        clearInterval(timer);
        showScore();
        inputField.blur();
    }
}

function showScore() {
    finalWpm.innerText = wpmTag.innerText;
    finalCpm.innerText = cpmTag.innerText;
    finalMistakes.innerText = mistakes;

    scoreBoard.classList.remove("hidden");
    tryAgainBtn.classList.add("blink");
}

randomParagraph();

inputField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", randomParagraph);
document.addEventListener("keydown", () => inputField.focus());
typingText.addEventListener("click", () => inputField.focus());
