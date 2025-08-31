// Game variables
let playerScore = 0;
let computerScore = 0;
let gameInProgress = false;

// Game choices 
const choices = {
    rock: {
        player: './image/Rock.png',        
        computer: './image/Rockright.png', 
        emoji: '✊'
    },
    paper: {
        player: './image/Paperleft.png',    
        computer: './image/Paperright.png', 
        emoji: '✋'
    },
    scissors: {
        player: './image/Scissorleft.png',   
        computer: './image/Scissorright.png', 
        emoji: '✌️'
    }
};

// Reset to default images 
function resetToDefaultImages() {
    const playerImg = document.getElementById('player-img');
    const computerImg = document.getElementById('computer-img');
    
    if (playerImg) {
        playerImg.src = './image/Rock.png';    
        playerImg.style.transform = 'scaleX(1)';
    }
    
    if (computerImg) {
        computerImg.src = './image/fist.png';  
        computerImg.style.transform = 'scaleX(1)';
    }
}

// Initialize game
function initGame() {
    console.log('Initializing game...');
    
    // Reset to default images 
    resetToDefaultImages();
    
    // Get remaining DOM elements
    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    const playground = document.querySelector('.playground');
    
    // Reset scores
    playerScore = 0;
    computerScore = 0;
    
    // Update display
    if (playerScoreEl) playerScoreEl.textContent = `You: ${playerScore}`;
    if (computerScoreEl) computerScoreEl.textContent = `Computer: ${computerScore}`;
    
    // Start shaking animation
    if (playground) {
        playground.classList.remove('game-active');
        playground.classList.add('shaking');
    }
    
    // Reset game state
    gameInProgress = false;
    
    console.log('Game initialized successfully');
}

// Get computer choice
function getComputerChoice() {
    const choiceNames = Object.keys(choices);
    const randomIndex = Math.floor(Math.random() * choiceNames.length);
    return choiceNames[randomIndex];
}

// Determine winner
function determineWinner(player, computer) {
    if (player === computer) return 'tie';
    
    const winConditions = {
        rock: 'scissors',
        paper: 'rock', 
        scissors: 'paper'
    };
    
    return winConditions[player] === computer ? 'player' : 'computer';
}

// Show flashy message 
function showFlashyMessage(result, playerChoice, computerChoice) {
    console.log('Showing flashy message...');
    
    // Message display time 
    const MESSAGE_DISPLAY_TIME = 3500; // 3.5 seconds
    
    let message, bgColor, textColor;
    
    if (result === 'tie') {
        message = "🤝 IT'S A TIE! 🤝";
        bgColor = '#ffd700';
        textColor = '#333';
    } else if (result === 'player') {
        message = `🎉 YOU WIN! 🎉\n${choices[playerChoice].emoji} beats ${choices[computerChoice].emoji}`;
        bgColor = '#10b981';
        textColor = '#fff';
    } else {
        message = `😔 YOU LOSE! 😔\n${choices[computerChoice].emoji} beats ${choices[playerChoice].emoji}`;
        bgColor = '#ef4444';
        textColor = '#fff';
    }
    
    // Remove any existing message
    const existingMessage = document.querySelector('.game-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = 'game-message';
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: ${bgColor};
        color: ${textColor};
        padding: 30px 40px;
        border-radius: 20px;
        font-size: 24px;
        font-weight: bold;
        text-align: center;
        z-index: 1000;
        box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        white-space: pre-line;
        animation: popIn 0.5s ease-out forwards;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popIn {
            0% { transform: translate(-50%, -50%) scale(0); }
            100% { transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes popOut {
            0% { transform: translate(-50%, -50%) scale(1); }
            100% { transform: translate(-50%, -50%) scale(0); }
        }
    `;
    if (!document.querySelector('#popup-styles')) {
        style.id = 'popup-styles';
        document.head.appendChild(style);
    }
    
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    // Remove message after specified time and restart animation
    setTimeout(() => {
        if (messageDiv && messageDiv.parentNode) {
            messageDiv.style.animation = 'popOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
                
                // Restart animations only after message is completely gone
                setTimeout(() => {
                    console.log('Resetting game for next round...');
                    const playground = document.querySelector('.playground');
                    
                    // Use the resetToDefaultImages function
                    resetToDefaultImages();
                    
                    // Restart shaking animation
                    if (playground) {
                        playground.classList.remove('game-active');
                        playground.classList.add('shaking');
                    }
                    
                    gameInProgress = false;
                    console.log('Game ready for next round');
                }, 200);
                
            }, 300);
        }
    }, MESSAGE_DISPLAY_TIME);
}

// Main game function with enhanced animation control
function playGame(playerChoice) {
    console.log('playGame called with:', playerChoice);
    
    // Prevent multiple clicks
    if (gameInProgress) {
        console.log('Game already in progress, ignoring click');
        return;
    }
    
    gameInProgress = true;
    console.log('Starting new game...');
    
    // STOP ALL ANIMATIONS immediately when button is clicked
    const playground = document.querySelector('.playground');
    if (playground) {
        playground.classList.remove('shaking');
        playground.classList.add('game-active');
    }
    
    // Get DOM elements
    const playerImg = document.getElementById('player-img');
    const computerImg = document.getElementById('computer-img');
    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    
    // Get computer choice
    const computerChoice = getComputerChoice();
    console.log('Computer chose:', computerChoice);
    
    // Update images immediately - clear any transforms
    if (playerImg) {
        playerImg.src = choices[playerChoice].player;
        playerImg.style.transform = 'scaleX(1)';
    }
    if (computerImg) {
        computerImg.src = choices[computerChoice].computer;
        computerImg.style.transform = 'scaleX(1)';
    }
    
    // Determine winner and update score
    const result = determineWinner(playerChoice, computerChoice);
    console.log('Result:', result);
    
    if (result === 'player') {
        playerScore++;
    } else if (result === 'computer') {
        computerScore++;
    }
    
    // Update score display
    if (playerScoreEl) playerScoreEl.textContent = `You: ${playerScore}`;
    if (computerScoreEl) computerScoreEl.textContent = `Computer: ${computerScore}`;
    
    // Show flashy message after 0.5 seconds
    setTimeout(() => {
        showFlashyMessage(result, playerChoice, computerChoice);
    }, 500);
}

// Reset game function
function resetGame() {
    console.log('Reset button clicked');
    
    // Clear any existing timeout
    gameInProgress = false;
    
    // Remove any flashy message
    const existingMessage = document.querySelector('.game-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Reinitialize game
    initGame();
}

// Event listeners and initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up game...');
    
    // Initialize game
    initGame();
    
    // Set up reset button
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetGame);
        console.log('Reset button event listener added');
    } else {
        console.error('Reset button not found!');
    }
});

// Backup initialization
window.addEventListener('load', function() {
    console.log('Window loaded');
    // Double-check initialization
    const playerImg = document.getElementById('player-img');
    if (playerImg && !playerImg.src.includes('Rock.png')) {
        initGame();
    }
});
