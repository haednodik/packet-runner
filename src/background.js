import { canvasWidth, canvasHeight, zoneWidth } from './config.js';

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

const backgrounds = [
    { sky: '#4a90d9', orb: { type: 'sun', color: 'yellow', x: 650, y: 100, radius: 50 } },
    { sky: '#d9684a', orb: { type: 'sun', color: 'orange', x: 650, y: 420, radius: 70 } },
    { sky: '#14213d', stars: makeStars(100), orb: { type: 'moon', color: '#e8e8e8', x: 650, y: 100, radius: 40 } },
    { sky: '#4a90d9', orb: { type: 'sun', color: 'yellow', x: 650, y: 100, radius: 50 } },
    { sky: '#d9684a', orb: { type: 'sun', color: 'orange', x: 650, y: 420, radius: 70 } },
    { sky: '#14213d', stars: makeStars(100), orb: { type: 'moon', color: '#e8e8e8', x: 650, y: 100, radius: 40 } }
];

export const levelWidth = zoneWidth * backgrounds.length;

function drawCircle(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawZone(ctx, zone) {
    ctx.fillStyle = zone.sky;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (zone.stars) {
        for (const star of zone.stars) {
            drawCircle(ctx, star.x, star.y, star.radius, 'white');
        }
    }

    const orb = zone.orb;
    drawCircle(ctx, orb.x, orb.y, orb.radius, orb.color);

    if (orb.type === 'moon') {
        drawCircle(ctx, orb.x - 12, orb.y - 8, 8, '#c4c4c4');
        drawCircle(ctx, orb.x + 14, orb.y + 12, 6, '#c4c4c4');
    }
}

export function drawBackground(ctx, cameraX) {
    const position = cameraX / zoneWidth;
    const current = Math.floor(position);
    const next = Math.min(current + 1, backgrounds.length - 1);
    const fade = Math.max(0, position - current - 0.75) / 0.25;

    drawZone(ctx, backgrounds[current]);
    ctx.globalAlpha = fade;
    drawZone(ctx, backgrounds[next]);
    ctx.globalAlpha = 1;
}