import { canvasWidth } from './config.js';

export const camera = {
    x: 0
};

export function updateCamera(targetX, levelWidth) {
    camera.x = targetX - canvasWidth / 2;
    camera.x = Math.max(0, Math.min(camera.x, levelWidth - canvasWidth));
}