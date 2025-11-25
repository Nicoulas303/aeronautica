const aviao = document.getElementById('aviao');
const container = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');

let aviaoX = 180;
const aviaoWidth = 40;
const containerWidth = 400;
const aviaoSpeed = 15;

let ovniSpeed = 2;
const speedIncreaseRate = 0.1;
let ovniInterval = 2000;
const ovniIntervalDecreaseRate = 50;

let score = 0;
let gameOver = false;
let gameLoopId;

aviao.style.left = `${aviaoX}px`;

document.addEventListener('keydown', (e) => {
    if (gameOver) return;

    if (e.key === 'ArrowLeft' || e.key === 'a') {
        aviaoX = Math.max(0, aviaoX - aviaoSpeed);
    } else if (e.key === 'ArrowRight' || e.key === 'd') {
        aviaoX = Math.min(containerWidth - aviaoWidth, aviaoX + aviaoSpeed);
    }

    aviao.style.left = `${aviaoX}px`;
});

function createOvni() {
    if (gameOver) return;

    const ovni = document.createElement('div');
    ovni.classList.add('ovni');
    ovni.innerHTML = '🛸';
    const ovniSize = 30;
    
    const randomX = Math.floor(Math.random() * (containerWidth - ovniSize));
    ovni.style.left = `${randomX}px`;

    container.appendChild(ovni);

    let ovniY = 0;

    function moveOvni() {
        if (gameOver) {
            ovni.remove();
            return;
        }

        ovniY += ovniSpeed;
        ovni.style.top = `${ovniY}px`;

        if (checkCollision(aviao, ovni)) {
            endGame();
            return;
        }

        if (ovniY > container.offsetHeight) {
            ovni.remove();
            updateScore();
            updateDifficulty();
        } else {
            requestAnimationFrame(moveOvni);
        }
    }

    requestAnimationFrame(moveOvni);
}

function updateDifficulty() {
    ovniSpeed += speedIncreaseRate;

    ovniInterval = Math.max(500, ovniInterval - ovniIntervalDecreaseRate);

    clearInterval(gameLoopId);
    gameLoopId = setInterval(createOvni, ovniInterval);
}

function updateScore() {
    score++;
    scoreDisplay.textContent = `Pontuação: ${score}`;
}

function checkCollision(element1, element2) {
    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const e1 = {
        left: rect1.left - containerRect.left,
        top: rect1.top - containerRect.top,
        right: rect1.right - containerRect.left,
        bottom: rect1.bottom - containerRect.top,
    };
    const e2 = {
        left: rect2.left - containerRect.left,
        top: rect2.top - containerRect.top,
        right: rect2.right - containerRect.left,
        bottom: rect2.bottom - containerRect.top,
    };

    return (
        e1.left < e2.right &&
        e1.right > e2.left &&
        e1.top < e2.bottom &&
        e1.bottom > e2.top
    );
}

function endGame() {
    gameOver = true;
    clearInterval(gameLoopId);
    document.querySelectorAll('.ovni').forEach(ovni => ovni.remove());

    const gameOverMessage = document.createElement('div');
    gameOverMessage.innerHTML = `
        <h1>GAME OVER!</h1>
        <p>Você atingiu ${score} pontos.</p>
        <p>Recarregue a página (F5) para jogar novamente.</p>
    `;
    gameOverMessage.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 20px;
        text-align: center;
        border-radius: 10px;
        z-index: 10;
    `;
    container.appendChild(gameOverMessage);
}

function startGame() {
    gameLoopId = setInterval(createOvni, ovniInterval);
}

startGame();