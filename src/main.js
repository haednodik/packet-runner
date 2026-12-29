import { keysHeld } from './input.js';
import { drawBackground, levelWidth } from './background.js';
import { player, updatePlayer, drawPlayer } from './player.js';
import { camera, updateCamera } from './camera.js';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function update() {
    updatePlayer(keysHeld, levelWidth);
    updateCamera(player.x, levelWidth);
}

function gameLoop() {
    update();
    drawBackground(ctx, camera.x);
    drawPlayer(ctx, camera.x);
    requestAnimationFrame(gameLoop);
}

gameLoop();