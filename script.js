// Clock Time
const clockValue = document.querySelector('#clockValue')

let hour12 = true

function showClock() {
    const date = new Date()

    clockValue.innerHTML = date.toLocaleTimeString("en-PK", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: hour12
    })
}

showClock()
setInterval(showClock, 1000)


const formatToggle = document.querySelector('#formatToggle')
formatToggle.addEventListener('click', () => {
    hour12 = !hour12
    formatToggle.textContent = hour12 ? "12H" : "24H"
})




// Clock Date
const clockDate = document.querySelector('#clockDate')


function showDate() {
    const date = new Date()
    clockDate.innerHTML = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    })
}

showDate()

setInterval(showDate, 86400000)




const modeSwitch = document.querySelector("#modeSwitch");
const clockView = document.querySelector('#clockView')
const stopwatchView = document.querySelector('#stopwatchView')
// const clockBtn = document.querySelector('#stopClickOnClock')
// const watchBtn = document.querySelector('#stopClickOnWatch')

modeSwitch.addEventListener('click', function () {
    const isChecked =
        modeSwitch.getAttribute("aria-checked") === "true"

    modeSwitch.setAttribute("aria-checked", !isChecked)




    // My code
    // const clockView = document.querySelector('#clockView')
    // const stopwatchView = document.querySelector('#stopwatchView')




    if (isChecked === false) {
        stopwatchView.style.display = "block"
        clockView.style.display = "none"
    }
    else if (isChecked === true) {
        stopwatchView.style.display = "none"
        clockView.style.display = "block"
    }
})




// Running Stopwatch

let centiSeconds = 0
let seconds = 0
let minutes = 0
let hours = 0

const stopwatchValue = document.querySelector('#stopwatchValue')

function startTimer() {
    centiSeconds++
    if (centiSeconds === 100) {
        centiSeconds = 0
        seconds++

        if (seconds === 60) {
            seconds = 0
            minutes++

            if (minutes === 60) {
                minutes = 0
                hours++
            }
        }
    }

    const centiSecStr = centiSeconds < 10 ? `0${centiSeconds}` : centiSeconds
    const secStr = seconds < 10 ? `0${seconds}` : seconds
    const minStr = minutes < 10 ? `0${minutes}` : minutes
    const hourStr = hours < 10 ? `0${hours}` : hours

    stopwatchValue.innerHTML = `${hourStr}:${minStr}:${secStr}.${centiSecStr}`

}

let intervalID = null

const startBtn = document.querySelector("#startBtn")
const resetBtn = document.querySelector('#resetBtn')
const pausebtn = document.querySelector('#pausebtn')
const resumeBtn = document.querySelector('#resumeBtn')
const lapBtn = document.querySelector('#lapBtn')
const tapeList = document.querySelector('#tapeList')
const tapeEmpty = document.querySelector('#tapeEmpty')


startBtn.addEventListener('click', function () {
    if (intervalID !== null) {
        clearInterval(intervalID)
    }
    intervalID = setInterval(startTimer, 10)
    startBtn.style.display = "none";
    pausebtn.style.display = "block";
    resumeBtn.style.display = "none";

    resetBtn.disabled = false;
    lapBtn.disabled = false;
})


lapBtn.addEventListener('click', function () {
    const laps = stopwatchValue.innerHTML


    const li = document.createElement("li")
    li.textContent = laps
    tapeList.appendChild(li)


    // tapeList.scrollTop = tapeList.scrollHeight
    li.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });



    tapeEmpty.style.display = "none"
})


pausebtn.addEventListener('click', function () {
    clearInterval(intervalID)
    intervalID = null

    pausebtn.style.display = "none";
    resumeBtn.style.display = "block";
    startBtn.style.display = "none";
    lapBtn.disabled = true
})


resetBtn.addEventListener('click', function () {
    clearInterval(intervalID)
    intervalID = null

    stopwatchValue.innerHTML = `00:00:00.00`
    centiSeconds = 0
    seconds = 0
    minutes = 0
    hours = 0


    startBtn.style.display = "block";
    pausebtn.style.display = "none";
    resumeBtn.style.display = "none";

    resetBtn.disabled = true;
    lapBtn.disabled = true;

    tapeList.innerHTML = ""



    tapeEmpty.style.display = "block"
})



resumeBtn.addEventListener('click', function () {
    intervalID = setInterval(startTimer, 10)

    resumeBtn.style.display = "none";
    pausebtn.style.display = "block";
    startBtn.style.display = "none";
    lapBtn.disabled = false
})