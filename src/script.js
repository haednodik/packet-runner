const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;
const characterSize = 40;
const walkSpeed = 5;
const gravity = 0.6;
const jumpStrength = -10;
const groundY = canvasHeight - characterSize;

const zoneWidth = 1600;
const backgrounds = [
    { sky: '#4a90d9', orb: { type: 'sun',  color: 'yellow',  x: 650, y: 100, radius: 50 } },
    { sky: '#d9684a', orb: { type: 'sun',  color: 'orange',  x: 650, y: 420, radius: 70 } },
    { sky: '#14213d', orb: { type: 'moon', color: '#e8e8e8', x: 650, y: 100, radius: 40 }, stars: makeStars(100) },
    { sky: '#4a90d9', orb: { type: 'sun',  color: 'yellow',  x: 650, y: 100, radius: 50 } },
    { sky: '#d9684a', orb: { type: 'sun',  color: 'orange',  x: 650, y: 420, radius: 70 } },
    { sky: '#14213d', orb: { type: 'moon', color: '#e8e8e8', x: 650, y: 100, radius: 40 }, stars: makeStars(100) }
];
const levelWidth = zoneWidth * backgrounds.length;

let characterX = 0;
let characterY = groundY;
let velocityY = 0;
let cameraX = 0;

const keysHeld = {
    ArrowRight: false,
    ArrowLeft: false,
    ArrowUp: false
};

function makeStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight * 0.7,
            radius: Math.random() * 1.5 + 0.5
        });
    }
    return stars;
}

function update() {
    // Horizontal movement
    if (keysHeld.ArrowRight) {
        characterX += walkSpeed;
    } else if (keysHeld.ArrowLeft) {
        characterX -= walkSpeed;
    }
    characterX = Math.max(0, characterX);
    characterX = Math.min(characterX, levelWidth - characterSize);

    // Jumping
    if (keysHeld.ArrowUp && characterY === groundY) {
        velocityY = jumpStrength;
    }
    velocityY += gravity;
    characterY += velocityY;
    if (characterY >= groundY) {
        characterY = groundY;
        velocityY = 0;
    }

    // Camera follows the character
    cameraX = characterX - canvasWidth / 2;
    cameraX = Math.max(0, cameraX);
    cameraX = Math.min(cameraX, levelWidth - canvasWidth);
}

function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawZone(zone) {
    // Sky first, so everything else sits on top
    ctx.fillStyle = zone.sky;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (zone.stars) {
        for (const star of zone.stars) {
            drawCircle(star.x, star.y, star.radius, 'white');
        }
    }

    const orb = zone.orb;
    drawCircle(orb.x, orb.y, orb.radius, orb.color);

    if (orb.type === 'moon') {
        // Two craters
        drawCircle(orb.x - 12, orb.y - 8, 8, '#c4c4c4');
        drawCircle(orb.x + 14, orb.y + 12, 6, '#c4c4c4');
    }
}

function drawBackground() {
    const position = cameraX / zoneWidth;
    const current = Math.floor(position);
    const next = Math.min(current + 1, backgrounds.length - 1);
    const fade = Math.max(0, position - current - 0.75) / 0.25;

    drawZone(backgrounds[current]);

    ctx.globalAlpha = fade;
    drawZone(backgrounds[next]);
    ctx.globalAlpha = 1;
}

function drawScenery() {

}

function drawCharacter() {
    ctx.fillStyle = 'white';
    ctx.fillRect(characterX - cameraX, characterY, characterSize, characterSize);
}

function gameLoop() {
    update();
    drawBackground();
    drawScenery();
    drawCharacter();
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

for (const button of document.querySelectorAll('#controls button')) {
    const key = button.dataset.key;
    const press = () => { keysHeld[key] = true; };
    const release = () => { keysHeld[key] = false; };

    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('contextmenu', (e) => e.preventDefault());
}

gameLoop();
