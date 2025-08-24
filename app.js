//Score Logic
let homeScore = 0;
let awayScore = 0;

//DOM Elements
const homeScoreEl = document.getElementById("home-team-score-el");
const awayScoreEl = document.getElementById("away-team-score-el");
const winnerMessage = document.getElementById("winner-message");
const resetBtn = document.getElementById("reset-btn");

//DOM Home Team Buttons
const homeTouchdownBtn = document.getElementById("home-touchdown");
const homeExtraPointBtn = document.getElementById("home-extrapoint");
const homeFieldGoalBtn = document.getElementById("home-fieldgoal");

//DOM Away Team Buttons
const awayTouchdownBtn = document.getElementById("away-touchdown");
const awayExtraPointBtn = document.getElementById("away-extrapoint");
const awayFieldGoalBtn = document.getElementById("away-fieldgoal");

//Event listeners
homeTouchdownBtn.addEventListener("click", homeTdFunc);
homeExtraPointBtn.addEventListener("click", homeEpFunc);
homeFieldGoalBtn.addEventListener("click", homeFgFunc);
awayTouchdownBtn.addEventListener("click", awayTdFunc);
awayExtraPointBtn.addEventListener("click", awayEpFunc);
awayFieldGoalBtn.addEventListener("click", awayFgFunc);
resetBtn.addEventListener("click", resetGame);

//Functions
function winnerLogic () {

if (homeScore >= 42) {

    winnerMessage.textContent = "Home Team Wins!!!"

    resetBtn.style.display = "block";

    disableButtons ();
    
} else if (awayScore >= 42) {

    winnerMessage.textContent = "Away Team Wins!!!"

    resetBtn.style.display = "block";

    disableButtons ();
}

}

function homeTdFunc () {

    homeScore += homeScore + 6;

    homeScoreEl.textContent = homeScore;

    winnerLogic();
}

function homeEpFunc () {

    homeScore += 1;

    homeScoreEl.textContent = homeScore;

    winnerLogic();
}

function homeFgFunc () {

    homeScore += 3;

    homeScoreEl.textContent = homeScore;

    winnerLogic();
}

function awayTdFunc () {

    awayScore += awayScore + 6;

    awayScoreEl.textContent = awayScore;

    winnerLogic();
}

function awayEpFunc () {

    awayScore += 1;

    awayScoreEl.textContent = awayScore;

    winnerLogic();
}

function awayFgFunc () {

    awayScore += 3;

    awayScoreEl.textContent = awayScore;

    winnerLogic();
}

function resetGame () {
    homeScore = 0;
    awayScore = 0;

    awayScoreEl.textContent = awayScore;
    homeScoreEl.textContent = homeScore;

    winnerMessage.textContent = "";

    resetBtn.style.display = "none";

    enableButtons()
}

function disableButtons () {

    homeTouchdownBtn.disabled = true;
    homeExtraPointBtn.disabled = true;
    homeFieldGoalBtn.disabled = true;
    awayTouchdownBtn.disabled = true;
    awayExtraPointBtn.disabled = true;
    awayFieldGoalBtn.disabled = true;

}

function enableButtons () {

    homeTouchdownBtn.disabled = false;
    homeExtraPointBtn.disabled = false;
    homeFieldGoalBtn.disabled = false;
    awayTouchdownBtn.disabled = false;
    awayExtraPointBtn.disabled = false;
    awayFieldGoalBtn.disabled = false;

}