import styles from './WinModal.module.css';
import { Trophy } from 'lucide-react';

export default function WinModal({ moves, timer, onRestart }) {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.iconWrapper}>
                    <Trophy size={48} />
                </div>
                <h2>You Won!</h2>
                <p>Great memory! Here are your stats:</p>
                <div className={styles.stats}>
                    <div className={styles.statItem}>
                        <span>Moves</span>
                        <strong>{moves}</strong>
                    </div>
                    <div className={styles.statItem}>
                        <span>Time</span>
                        <strong>{formatTime(timer)}</strong>
                    </div>
                </div>
                <button className={styles.restartBtn} onClick={onRestart}>
                    Play Again
                </button>
            </div>
        </div>
    );
}
