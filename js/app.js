/*-------------------------------- Constants --------------------------------*/
const choices = ['rock', 'paper', 'scissors'];

/*-------------------------------- Variables --------------------------------*/
let playerChoice;
let computerChoice; 
let msg;

/*------------------------ Cached Element References ------------------------*/
const resultDisplayEl = document.querySelector('#result-display');

/*-------------------------------- Functions --------------------------------*/
const play = (event) => console.log(event.target); /* dom event to display the button */
const getPlayerChoice = (event) => console.log('getPlayerChoice:', event); /* another dom event */

const getComputerChoice = () => { /* use math class to choose random so that the player playes vs the computer*/
  const randomIndex = Math.floor(Math.random() * choices.length);
  computerChoice = choices[randomIndex];
};

const compare = () => { /* compare the results */
  if (playerChoice === computerChoice) {
    msg = 'You tied!';
  } else if (playerChoice === choices[0] && computerChoice === choices[2]) { 
    // "rock" vs. "scissors"
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[1] && computerChoice === choices[0]) { 
    // "paper" vs. "rock"
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[2] && computerChoice === choices[1]) { 
    // "scissors" vs. "paper"
    msg = 'Congrats! You win!';
  } else {
    msg = 'You lose! Try again?';
  }
};

const render = () => { /* to display the game result in <p> */
  resultDisplayEl.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}. ${msg}`;
}

/* game code */

const getPlayerChoiceGame = (event) => playerChoice = event.target.id;

const playGame = (event) => {
    getPlayerChoiceGame(event);  // captures player choice, updates state
    getComputerChoice();  // randomly selects computers choice, updates state
    compare();            // determines winning result
    render();             // renders result message back to the user 
}; 

const resetGame = () => {
  playerChoice = null;
  computerChoice = null;
  resultDisplayEl.textContent = '';  // also clear any displayed messages or game outcomes on the page.
}

/*----------------------------- Event Listeners -----------------------------*/
document.querySelector('#rock').addEventListener('click', playGame);
document.querySelector('#paper').addEventListener('click', playGame);
document.querySelector('#scissors').addEventListener('click', playGame);
/* another way
document.querySelectorAll('button').forEach(function (button) {
  button.addEventListener('click', play);
});
*/

document.querySelector('#resetButton').addEventListener('click', resetGame);