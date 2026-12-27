const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
let characterX = 0;
const characterSize = 40;
const walkSpeed = 5;
const groundY = canvasHeight - characterSize;
let characterY = groundY;
let velocityY = 0;
const gravity = 0.6;
const jumpStrength = -10;

let cameraX = 0;
const zoneWidth = 1600;
const backgrounds = ["red", "green", "blue"];
const levelWidth = zoneWidth * backgrounds.length;

let keysHeld = {
    'ArrowRight': false,
    'ArrowLeft': false,
    'ArrowUp': false
};

function update() {
    if (keysHeld['ArrowRight']) {
        characterX += walkSpeed;
    } else if (keysHeld['ArrowLeft']) {
        characterX -= walkSpeed;
    }

    characterX = Math.max(0, characterX);
    characterX = Math.min(characterX, (levelWidth - characterSize));
    cameraX = characterX - canvasWidth / 2;
    cameraX = Math.max(0, cameraX);
    cameraX = Math.min(cameraX, (levelWidth - canvasWidth));

    if (keysHeld['ArrowUp'] && characterY === groundY) {
        velocityY = jumpStrength;
    }

    velocityY += gravity;
    characterY += velocityY;

    if (characterY >= groundY) {
        characterY = groundY;
        velocityY = 0;
    }
}

function draw() {
    ctx.fillStyle = 'blue';
    ctx.fillRect(characterX - cameraX, characterY, characterSize, characterSize);
}

function gameLoop() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (event) => {
    if (event.key in keysHeld) {
        event.preventDefault();
        keysHeld[event.key] = true;
    }
});

document.addEventListener('keyup', (event) => {
    if (event.key in keysHeld) {
        keysHeld[event.key] = false;
    }
});

gameLoop();
