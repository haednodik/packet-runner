export const keysHeld = {
    ArrowRight: false,
    ArrowLeft: false,
    ArrowUp: false
};

function setKey(key, isHeld) {
    keysHeld[key] = isHeld;
}

// Keyboard
document.addEventListener('keydown', (event) => {
    if (event.key in keysHeld) {
        event.preventDefault();
        setKey(event.key, true);
    }
});

document.addEventListener('keyup', (event) => {
    if (event.key in keysHeld) {
        setKey(event.key, false);
    }
});

// On-screen buttons
for (const button of document.querySelectorAll('#controls button')) {
    const key = button.dataset.key;

    button.addEventListener('pointerdown', () => setKey(key, true));
    button.addEventListener('pointerup', () => setKey(key, false));
    button.addEventListener('pointercancel', () => setKey(key, false));
    button.addEventListener('contextmenu', (event) => event.preventDefault());
}

// Don't leave keys stuck if the player switches tabs or windows
window.addEventListener('blur', () => {
    for (const key in keysHeld) {
        setKey(key, false);
    }
});