let studyTime = 25 * 60; // 25 minutes
let shortBreak = 5 * 60; // 5 minutes
let longBreak = 15 * 60; // 15 minutes

let time = studyTime;
let timer;
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const studyBtn = document.getElementById("studyBtn");
const shortBtn = document.getElementById("shortBtn");
const longBtn = document.getElementById("longBtn");

// Format seconds to mm:ss
function formatTime(sec){
  let minutes = Math.floor(sec/60);
  let seconds = sec%60;
  seconds = seconds < 10 ? "0"+seconds : seconds;
  return minutes + ":" + seconds;
}

// Update timer display
function updateDisplay(){
  timerDisplay.innerText = formatTime(time);
}

// Set timer type
function setTimer(type){
  clearInterval(timer);
  isRunning = false;

  // Remove active class
  studyBtn.classList.remove("active");
  shortBtn.classList.remove("active");
  longBtn.classList.remove("active");

  if(type === "study"){
    time = studyTime;
    studyBtn.classList.add("active");
  }
  else if(type === "short"){
    time = shortBreak;
    shortBtn.classList.add("active");
  }
  else if(type === "long"){
    time = longBreak;
    longBtn.classList.add("active");
  }

  updateDisplay();
}

// Start timer
function startTimer(){
  if(isRunning) return;
  isRunning = true;
  timer = setInterval(function(){
    if(time <= 0){
      clearInterval(timer);
      alert("Time's up! ⏰");
      isRunning = false;
    } else {
      time--;
      updateDisplay();
    }
  },1000);
}

// Pause timer
function pauseTimer(){
  clearInterval(timer);
  isRunning = false;
}

// Reset timer
function resetTimer(){
  clearInterval(timer);
  isRunning = false;
  if(studyBtn.classList.contains("active")) time = studyTime;
  else if(shortBtn.classList.contains("active")) time = shortBreak;
  else if(longBtn.classList.contains("active")) time = longBreak;
  updateDisplay();
}

// Initialize
updateDisplay();