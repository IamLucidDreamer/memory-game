import DarkModeToggle from './DarkModeToggle';
import styles from './GameControls.module.css';
import { RotateCcw } from 'lucide-react';

export default function GameControls({ moves, timer, onReset }) {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className={styles.controls}>
            <div className={styles.stat}>
                <span className={styles.label}>Moves</span>
                <span className={styles.value}>{moves}</span>
            </div>
            <div className={styles.stat}>
                <span className={styles.label}>Time</span>
                <span className={styles.value}>{formatTime(timer)}</span>
            </div>
            <div className={styles.actions}>
                <button className={styles.resetBtn} onClick={onReset} aria-label="Restart Game">
                    <RotateCcw size={20} />
                    <span className={styles.btnText}>Restart</span>
                </button>
                <DarkModeToggle />
            </div>
        </div>
    );
}
