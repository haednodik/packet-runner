import {
    canvasWidth, characterSize, walkSpeed, gravity, jumpStrength, groundY
} from './config.js';

export const player = {
    x: 0,
    y: groundY,
    velocityY: 0
};

export function updatePlayer(keysHeld) {
    if (keysHeld.ArrowRight) {
        player.x += walkSpeed;
    } else if (keysHeld.ArrowLeft) {
        player.x -= walkSpeed;
    }
    player.x = Math.max(0, Math.min(player.x, canvasWidth - characterSize));

    if (keysHeld.ArrowUp && player.y === groundY) {
        player.velocityY = jumpStrength;
    }
    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y >= groundY) {
        player.y = groundY;
        player.velocityY = 0;
    }
}

export function drawPlayer(ctx) {
    ctx.fillStyle = 'white';
    ctx.fillRect(player.x, player.y, characterSize, characterSize);
}