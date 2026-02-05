export const vibrate = (pattern) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
    }
};

export const hapticPatterns = {
    flip: 10, // Light tap for flip
    match: [50, 50, 50], // Double tap for match
    mismatch: 50, // Slightly longer for mismatch
    win: [100, 50, 100, 50, 200], // Fanfare pattern
};
