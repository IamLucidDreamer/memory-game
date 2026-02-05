// Simple Web Audio API synth to avoid external assets

let audioContext = null;

const createOscillator = (type, freq, duration, startTime, vol = 0.1) => {
    if (!audioContext) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(vol, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
};

export const playSound = (type) => {
    // Initialize context on first user interaction if needed
    if (!audioContext && typeof window !== 'undefined') {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }

    if (!audioContext) return;

    const now = audioContext.currentTime;

    switch (type) {
        case 'flip':
            createOscillator('sine', 600, 0.1, now, 0.1);
            break;

        case 'match':
            createOscillator('sine', 440, 0.1, now, 0.1); // A4
            createOscillator('sine', 554.37, 0.1, now + 0.1, 0.1); // C#5
            createOscillator('sine', 659.25, 0.2, now + 0.2, 0.1); // E5
            break;

        case 'mismatch':
            createOscillator('sawtooth', 200, 0.2, now, 0.05);
            createOscillator('sawtooth', 150, 0.2, now + 0.1, 0.05);
            break;

        case 'win':
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C Major arpeggio
            notes.forEach((freq, i) => {
                createOscillator('square', freq, 0.2, now + (i * 0.1), 0.05);
            });
            createOscillator('sine', 1046.50, 0.6, now + 0.4, 0.1); // Sustained high C
            break;

        default:
            break;
    }
};
