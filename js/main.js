'use strict';

/***********************************************************************************/
/* *********************************** DONNEES *************************************/
/***********************************************************************************/
const takeOffButton = document.getElementById("firing-button")
const cancelButton = document.getElementById("cancel-button")
const restartButton = document.getElementById("restart-button")
const whereDisplayTime = document.getElementById("billboard")
const whereRestart = document.getElementById("reboot-board")
const spanTime = whereDisplayTime.querySelector("span")
const spanRestart = whereRestart.querySelector("span")
const rocket = document.getElementById("rocket");
let start = false
const windowWidth = window.outerWidth
const windowHeight = window.outerHeight
const main = document.querySelector('main')
const marginStar = 3
let interval
let onGround = true
let allowedReset = false


/***********************************************************************************/
/* ********************************** FONCTIONS ************************************/
/***********************************************************************************/
function chrono() {
    if (!start) {
        spanRestart.textContent = "No reset in progress"
        start = true
        cancelButton.classList.remove('disabled')
        takeOffButton.classList.add('disabled')
        rocket.src = '../images/rocket2.gif'

        let i = 10
        interval = setInterval(function () {
            spanTime.textContent = "00\u00A0\u00A0\u00A0" + i.toString()
            i--
            if (i === -1) {
                clearInterval(interval)
                rocket.classList.add("tookOff")
                rocket.src = '../images/rocket3.gif'
                onGround = false
                cancelButton.classList.add('disabled')
                setTimeout(() => {
                    allowedReset = true
                    restartButton.classList.remove('disabled')
                    rocket.src = '../images/rocket1.png'
                }, 10000)
            }
        }, 1000)
    }
}

function cancelTakeOff() {
    if (start && onGround) {
        start = false
        cancelButton.classList.add('disabled')
        takeOffButton.classList.remove('disabled')
        clearInterval(interval)
        rocket.src = '../images/rocket1.png'
    }
}

function displayStars() {
    for (let i = 0; i <= 150; i++) {
        const newDiv = document.createElement('div')
        newDiv.classList.add('star')
        newDiv.style.left = (Math.floor(Math.random() * (windowWidth - marginStar))).toString() + "px"
        newDiv.style.top = (Math.floor(Math.random() * (windowHeight - marginStar))).toString() + "px"
        newDiv.style.color = 'white'
        let rand = Math.floor(Math.random() * 3)
        if (rand === 0) {
            newDiv.classList.add('tiny')
        }
        else if (rand === 1) {
            newDiv.classList.add('normal')
        }
        else {
            newDiv.classList.add('big')
        }
        main.prepend(newDiv)
    }
}

function restart() {
    if (allowedReset) {
        rocket.src = '../images/rocket3.gif'
        rocket.classList.remove('tookOff')
        spanRestart.textContent = "Reset in progress"
        restartButton.classList.add('disabled')
        setTimeout(() => {
            takeOffButton.classList.remove('disabled')
            spanRestart.textContent = "Reset completed"
            rocket.src = '../images/rocket1.png'
            onGround = true
            start = false
        }, 10000)
    }
}


/************************************************************************************/
/* ******************************** CODE PRINCIPAL **********************************/
/************************************************************************************/
displayStars()
takeOffButton.addEventListener("click", () => {
    chrono();
});
cancelButton.addEventListener("click", () => {
    cancelTakeOff();
});
restartButton.addEventListener("click", () => {
    restart();
});

