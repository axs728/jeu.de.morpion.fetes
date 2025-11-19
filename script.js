const defaultConfig = {
    game_title: "Morpion Quiz Français",
    player1_name: "Joueur 1",
    player2_name: "Joueur 2"
};

const questions = [
    {
        question: "Quelle fête célèbre-t-on le 14 juillet en France?",
        answers: ["La fête de la Bastille", "Noël", "Pâques", "La Toussaint"],
        correct: 0
    },
    {
        question: "Quel gâteau traditionnel mange-t-on à l'Épiphanie?",
        answers: ["La bûche de Noël", "La galette des rois", "Le pain d'épices", "La tarte tatin"],
        correct: 1
    },
    {
        question: "Quand célèbre-t-on la Fête de la Musique?",
        answers: ["Le 1er mai", "Le 21 juin", "Le 25 décembre", "Le 1er janvier"],
        correct: 1
    },
    {
        question: "Que fait-on traditionnellement le 1er mai en France?",
        answers: ["On offre du chocolat", "On offre du muguet", "On offre des roses", "On offre des cadeaux"],
        correct: 1
    },
    {
        question: "Comment s'appelle le repas traditionnel de Noël en France?",
        answers: ["Le réveillon", "Le dîner", "Le banquet", "La fête"],
        correct: 0
    },
    {
        question: "Quelle est la spécialité culinaire de la Chandeleur?",
        answers: ["Les croissants", "Les crêpes", "Les baguettes", "Les macarons"],
        correct: 1
    },
    {
        question: "Le 11 novembre commémore quoi en France?",
        answers: ["La Révolution française", "L'Armistice de 1918", "La libération", "La République"],
        correct: 1
    },
    {
        question: "Qu'est-ce qu'on cache dans la galette des rois?",
        answers: ["Une pièce", "Une fève", "Un bonbon", "Une amande"],
        correct: 1
    },
    {
        question: "Quelle fête religieuse précède Pâques de 40 jours?",
        answers: ["Noël", "Le Carême", "La Pentecôte", "La Toussaint"],
        correct: 1
    },
    {
        question: "Que célèbre-t-on le 8 mai en France?",
        answers: ["La fête du travail", "La victoire de 1945", "La fête nationale", "L'Armistice"],
        correct: 1
    }
];

let currentPlayer = 1;
let board = Array(9).fill(null);
let player1Wins = 0;
let player2Wins = 0;
let gameActive = true;
let canPlaceMarker = false;
let usedQuestions = [];
let currentQuestion = null;

// Funcție ajutătoare pentru a obține numele jucătorului (simplificată)
function getPlayerName(player) {
    // În mediu live, ar folosi config; aici ne bazăm pe defaultConfig
    return player === 1 ? defaultConfig.player1_name : defaultConfig.player2_name;
}

function initGame() {
    loadNewQuestion();
    updateTurnIndicator();
    updateActivePlayer();
    // Actualizează afișarea scorurilor la inițializare
    document.getElementById('player1-wins').textContent = player1Wins;
    document.getElementById('player2-wins').textContent = player2Wins;
}

function loadNewQuestion() {
    // Resetează întrebările folosite dacă au fost toate utilizate
    if (usedQuestions.length === questions.length) {
        usedQuestions = [];
    }

    let availableQuestions = questions.filter((_, index) => !usedQuestions.includes(index));
    let randomIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[randomIndex];
    
    // Găsește și adaugă indexul original al întrebării la cele folosite
    const originalIndex = questions.indexOf(currentQuestion);
    usedQuestions.push(originalIndex);

    document.getElementById('question').textContent = currentQuestion.question;
    
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';
    
    currentQuestion.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        // Transmite indexul corect și butonul la checkAnswer
        btn.onclick = () => checkAnswer(index, btn); 
        answersContainer.appendChild(btn);
    });

    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('quiz-section').classList.remove('hidden');
    canPlaceMarker = false;
    disableBoard();
}

function checkAnswer(selectedIndex, clickedButton) {
    const feedback = document.getElementById('feedback');
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Dezactivează toate butoanele după primul clic
    answerButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQuestion.correct) {
        // Răspuns corect
        feedback.textContent = '✓ Correct! Placez votre marqueur sur le plateau.';
        feedback.className = 'feedback correct';
        feedback.classList.remove('hidden');
        canPlaceMarker = true;
        enableBoard();
    } else {
        // Răspuns incorect
        
        // Evidențiază răspunsul corect
        answerButtons[currentQuestion.correct].style.backgroundColor = '#d4edda';

        // Afișează feedback-ul și butonul de continuare
        feedback.innerHTML = `❌ Incorrect! La bonne réponse était: ${currentQuestion.answers[currentQuestion.correct]}<br><button class="continue-btn" onclick="continueToNextPlayer()">Joueur Suivant</button>`;
        feedback.className = 'feedback incorrect';
        feedback.classList.remove('hidden');
        
        // Marcăm răspunsul greșit (opțional)
        clickedButton.style.backgroundColor = '#f8d7da';
    }
}

// Această funcție a fost făcută globală pentru a putea fi apelată din HTML
window.continueToNextPlayer = function() { 
    // Schimbă jucătorul
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
}

function disableBoard() {
    document.querySelectorAll('.cell').forEach(cell => {
        if (!cell.classList.contains('taken')) {
            cell.classList.add('disabled');
        }
    });
}

function enableBoard() {
    document.querySelectorAll('.cell').forEach(cell => {
        if (!cell.classList.contains('taken')) {
            cell.classList.remove('disabled');
        }
    });
}

function updateTurnIndicator() {
    const playerName = getPlayerName(currentPlayer);
    
    document.getElementById('turn-indicator').textContent = 
        `Tour de ${playerName} - Répondez à la question!`;
}

function updateActivePlayer() {
    const player1Card = document.getElementById('player1-card');
    const player2Card = document.getElementById('player2-card');
    
    if (currentPlayer === 1) {
        player1Card.classList.add('active');
        player2Card.classList.remove('active');
    } else {
        player2Card.classList.add('active');
        player1Card.classList.remove('active');
    }
}

document.getElementById('board').addEventListener('click', (e) => {
    if (!e.target.classList.contains('cell') || !gameActive || !canPlaceMarker) return;
    
    const index = parseInt(e.target.dataset.index);
    const cellElement = e.target;
    
    if (board[index] !== null) return;

    // Plasează marker-ul
    board[index] = currentPlayer;
    cellElement.textContent = currentPlayer === 1 ? '❌' : '⭕';
    cellElement.classList.add('taken');
    cellElement.classList.add('disabled'); // Dezactivează celula după plasarea markerului
    cellElement.classList.add(currentPlayer === 1 ? 'player1' : 'player2');
    
    canPlaceMarker = false; // Reset pentru a forța o nouă întrebare

    if (checkWinner()) {
        const playerName = getPlayerName(currentPlayer);
        
        document.getElementById('winner-text').textContent = `${playerName} gagne! 🎉`;
        document.getElementById('game-over').classList.remove('hidden');
        document.getElementById('quiz-section').classList.add('hidden');
        gameActive = false;
        
        if (currentPlayer === 1) {
            player1Wins++;
            document.getElementById('player1-wins').textContent = player1Wins;
        } else {
            player2Wins++;
            document.getElementById('player2-wins').textContent = player2Wins;
        }
        
        return;
    }

    if (board.every(cell => cell !== null)) {
        document.getElementById('winner-text').textContent = "Match nul! 🤝";
        document.getElementById('game-over').classList.remove('hidden');
        document.getElementById('quiz-section').classList.add('hidden');
        gameActive = false;
        return;
    }

    // Trecerea la următorul jucător și o nouă întrebare
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
});

function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] !== null && board[a] === board[b] && board[a] === board[c];
    });
}

// Această funcție a fost făcută globală pentru a putea fi apelată din HTML
window.resetGame = function() {
    currentPlayer = 1;
    board = Array(9).fill(null);
    gameActive = true;
    canPlaceMarker = false;
    usedQuestions = [];
    
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'player1', 'player2');
        cell.classList.add('disabled'); // Celulele trebuie să fie dezactivate la începutul jocului
    });
    
    document.getElementById('game-over').classList.add('hidden');
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
}

// Inițializare joc
initGame();

// Funcțiile elementSdk au fost menținute în codul original, deși nu sunt esențiale 
// pentru un joc HTML/JS independent și pot fi eliminate dacă rulați codul local.
// Ele sunt lăsate aici doar pentru a păstra structura inițială.
async function onConfigChange(config) {
    const gameTitle = config.game_title || defaultConfig.game_title;
    const player1Name = config.player1_name || defaultConfig.player1_name;
    const player2Name = config.player2_name || defaultConfig.player2_name;

    document.getElementById('game-title').textContent = gameTitle;
    document.getElementById('player1-name').textContent = player1Name;
    document.getElementById('player2-name').textContent = player2Name;
    
    updateTurnIndicator();
}

if (window.elementSdk) {
    window.elementSdk.init({
      defaultConfig,
      onConfigChange,
      mapToCapabilities: (config) => ({
        recolorables: [],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
      }),
      mapToEditPanelValues: (config) => new Map([
        ["game_title", config.game_title || defaultConfig.game_title],
        ["player1_name", config.player1_name || defaultConfig.player1_name],
        ["player2_name", config.player2_name || defaultConfig.player2_name]
      ])
    });
}