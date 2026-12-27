const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
let characterX = 0;
let characterY = canvasHeight - 50;
let characterSize = 40;
let walkSpeed = 5;
let keysHeld = {
    'ArrowRight': false,
    'ArrowLeft': false
};

function update() {
    if (keysHeld['ArrowRight'] && characterX + characterSize < canvasWidth) {
        characterX += walkSpeed;
    } else if (keysHeld['ArrowLeft'] && characterX > 0) {
        characterX -= walkSpeed;
    }
}

function draw() {
    ctx.fillStyle = 'blue';
    ctx.fillRect(characterX, characterY, characterSize, characterSize);
}

function gameLoop() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        keysHeld[event.key] = true;
    }
});

document.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        keysHeld[event.key] = false;
    }
});

gameLoop();
