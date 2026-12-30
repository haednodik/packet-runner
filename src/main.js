import { canvasWidth, characterSize } from './config.js';
import { keysHeld } from './input.js';
import { drawBackground } from './background.js';
import { player, updatePlayer, drawPlayer } from './player.js';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function gameLoop() {
    updatePlayer(keysHeld);
    const progress = player.x / (canvasWidth - characterSize);

    drawBackground(ctx, progress);
    drawPlayer(ctx);
    requestAnimationFrame(gameLoop);
}

gameLoop();