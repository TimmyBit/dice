const rollBtn = document.querySelector('.roll');
const blueIcon = document.querySelector('#blue-dice');
const redIcon = document.querySelector('#red-dice');
const blueScore = document.querySelector('#blue-score');
const redScore = document.querySelector('#red-score');
const message = document.querySelector('#victory-message');
let bScore = 0;

let rScore = 0;

const roll = () => {
    let randomNum1 = Math.floor(Math.random() * 6 + 1);
    let randomNum2 = Math.floor(Math.random() * 6 + 1);

    if (rollBtn.textContent === 'Roll') {
        if (randomNum1 === 1) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-one');
        } else if (randomNum1 === 2) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-two');
        } else if (randomNum1 === 3) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-three');
        } else if (randomNum1 === 4) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-four');
        } else if (randomNum1 === 5) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-five');
        } else if (randomNum1 === 6) {
            blueIcon.classList.remove('fa-dice');
            blueIcon.classList.add('fa-dice-six');
        }

        if (randomNum2 === 1) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-one');
        } else if (randomNum2 === 2) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-two');
        } else if (randomNum2 === 3) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-three');
        } else if (randomNum2 === 4) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-four');
        } else if (randomNum2 === 5) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-five');
        } else if (randomNum2 === 6) {
            redIcon.classList.remove('fa-dice');
            redIcon.classList.add('fa-dice-six');
        }

        if (randomNum1 === randomNum2) {
            message.textContent = 'Draw';
        } else if (randomNum1 > randomNum2) {
            bScore++;
            blueScore.textContent = bScore;
            message.textContent = 'Blue Wins';
        } else {
            rScore++;
            redScore.textContent = rScore;
            message.innerText = 'Red Wins';
        }

        rollBtn.textContent = 'Restart';
    } else if (rollBtn.textContent === 'Restart') {
        blueIcon.classList.remove(
            'fa-dice-one',
            'fa-dice-two',
            'fa-dice-three',
            'fa-dice-four',
            'fa-dice-five',
            'fa-dice-six'
        );
        redIcon.classList.remove(
            'fa-dice-one',
            'fa-dice-two',
            'fa-dice-three',
            'fa-dice-four',
            'fa-dice-five',
            'fa-dice-six'
        );
        blueIcon.classList.add('fa-dice');
        redIcon.classList.add('fa-dice');

        rollBtn.textContent = 'Roll';
        message.textContent = '';
    }
};

rollBtn.addEventListener('click', roll);
