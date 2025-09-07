const startBtn = document.querySelector('.btn-start'); 
const session = document.querySelector('.minutes'); 
const seconds = document.querySelector('.seconds');
const pauseBtn = document.querySelector('.btn-pause');
const resetBtn = document.querySelector('.btn-reset');
let myInterval; 
let state = true;// This defines when the application is running. If it is, the timer will progress. However, if the state is false, there will be an alert that notifies the user that the session has already started.

const appTimer = () => {
  const sessionAmount = Number.parseInt(session.textContent) // takes the string of minutes and turns it into an int
  const secondAmount = Number.parseInt(seconds.textContent) // takes the string of seconds and turns it into an int
  if(state) {
    state = false;
    let totalSeconds = sessionAmount * 60 + secondAmount; 

    const updateSeconds = () => {
        const minuteDiv = document.querySelector('.minutes');
        const secondDiv = document.querySelector('.seconds');

        totalSeconds--;

        let minutesLeft = Math.floor(totalSeconds/60); 
        let secondsLeft = totalSeconds % 60; // ensures that the secondsLeft variable is a positive integer between 0 and 59, inclusive.

        if(secondsLeft < 10) {
            secondDiv.textContent = '0' + secondsLeft;
        } else {
            secondDiv.textContent = secondsLeft;
        }
        minuteDiv.textContent = `${minutesLeft}` // this sets the shown minutes to the actual minutes left

        if(minutesLeft === 0 && secondsLeft === 0) {
            clearInterval(myInterval); //will "turn off" the updateSeconds() so it stops running every second.
        }
    }
    myInterval = setInterval(updateSeconds, 1000); //Web API function to run our updateSeconds() function every 1 second (or 1000 milliseconds). This is assigned to our myInterval function from earlier, so it can be turned off when the timer reaches 0.
  } 
  else {
    alert("Session has already started.")
  }
  pauseBtn.addEventListener('click', () => {
  state = true; 
  clearInterval(myInterval);
});
resetBtn.addEventListener('click', () => {
  state = true;
  clearInterval(myInterval);
  session.textContent = '25';
  seconds.textContent = '00';
});
}
startBtn.addEventListener('click', appTimer);




