let us = Number(localStorage.getItem("userScore")) || 0;
let cs = Number(localStorage.getItem("cpuScore")) || 0;
document.getElementById("user-score").innerText = us;
document.getElementById("comp-score").innerText = cs;


const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");

const drawGame = () => {
    msg.innerHTML = "It's a draw! ⚖️";
    msg.style.color = "yellow";
}
const getComputerChoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
};
const showChoices = (userChoice, computerChoice) => {

    const userImg = document.getElementById("user-pick-img");
    const cpuImg = document.getElementById("cpu-pick-img");

    const imageMap = {
        rock: "./images/rock.png",
        paper: "./images/paper.png",
        scissors: "./images/scissors.png"
    };

    userImg.style.visibility = "visible";
    cpuImg.style.visibility = "visible";

    userImg.src = imageMap[userChoice];
    cpuImg.src = imageMap[computerChoice];


    userImg.alt = `Your choice: ${userChoice}`;
    cpuImg.alt = `CPU choice: ${computerChoice}`;

    userImg.classList.remove("animate-pick");
    cpuImg.classList.remove("animate-pick");

    void userImg.offsetWidth;
    void cpuImg.offsetWidth;

    
    userImg.classList.add("animate-pick");
    cpuImg.classList.add("animate-pick");
};
const showWinner = (uwin) => {
    if (uwin) {
        msg.innerHTML = "You win! ✅";
        msg.style.color = "green";
        us++;
        document.getElementById("user-score").innerHTML = us;
        localStorage.setItem("userScore", us);
    }
    else {
        msg.innerHTML = "You lose! ❌";
        msg.style.color = "red";
        cs++;
        document.getElementById("comp-score").innerHTML = cs;
        localStorage.setItem("cpuScore", cs);
    }
};

const playGame = (userChoice) => { 
    const computerChoice = getComputerChoice();

    if (userChoice === computerChoice) {
        drawGame();
        showChoices(userChoice, computerChoice);
    }
    else {
    let uwin = true;
    if(userChoice==="rock"){
        uwin = computerChoice==="paper"?false:true;
    }
    else if(userChoice==="paper"){
        uwin = computerChoice==="scissors"?false:true;
    }
    else if(userChoice==="scissors"){
        uwin = computerChoice==="rock"?false:true;
    }
   

    showWinner(uwin);
    showChoices(userChoice, computerChoice);
}
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        document
            .querySelectorAll(".choice")
            .forEach(c => c.classList.remove("selected"));

        choice.classList.add("selected");
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});



const modal = document.getElementById("confirm-modal");
const resetBtn = document.getElementById("reset-btn");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");


function openModal() {
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

function resetGame() {
    us = 0;
    cs = 0;

    document.getElementById("user-score").innerText = us;
    document.getElementById("comp-score").innerText = cs;

    const userImg = document.getElementById("user-pick-img");
    const cpuImg = document.getElementById("cpu-pick-img");

    userImg.src = "./images/question.png";
    cpuImg.src = "./images/question.png";

    userImg.style.visibility = "visible";
    cpuImg.style.visibility = "visible";

    userImg.classList.remove("animate-pick");
    cpuImg.classList.remove("animate-pick");

    localStorage.removeItem("userScore");
    localStorage.removeItem("cpuScore");

    msg.innerText = "Game Reset! 🎮";
    msg.style.color = "orange";
}

resetBtn.addEventListener("click", openModal);
yesBtn.addEventListener("click", () => {
    // resetGame();
    closeModal();
    resetGame();
});
noBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});


const fullscreenBtn = document.getElementById("fullscreen-btn");

fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();

        fullscreenBtn.innerText = "🗗 Exit Full Screen";
    } else {
        document.exitFullscreen();

        fullscreenBtn.innerText = "⛶ Full Screen";
    }
});


document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        fullscreenBtn.innerText = "🗗 Exit Full Screen";
    } else {
        fullscreenBtn.innerText = "⛶ Full Screen";
    }
});