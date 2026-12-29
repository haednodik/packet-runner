import {
    characterSize, walkSpeed, gravity, jumpStrength, groundY
} from './config.js';

export const player = {
    x: 0,
    y: groundY,
    velocityY: 0
};

export function updatePlayer(keysHeld, levelWidth) {
    // Walking
    if (keysHeld.ArrowRight) {
        player.x += walkSpeed;
    } else if (keysHeld.ArrowLeft) {
        player.x -= walkSpeed;
    }
    player.x = Math.max(0, Math.min(player.x, levelWidth - characterSize));

    // Jumping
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

export function drawPlayer(ctx, cameraX) {
    ctx.fillStyle = 'white';
    ctx.fillRect(player.x - cameraX, player.y, characterSize, characterSize);
}