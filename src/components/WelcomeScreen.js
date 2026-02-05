import styles from './WelcomeScreen.module.css';
import { BrainCircuit } from 'lucide-react';

export default function WelcomeScreen({ onStart }) {
    return (
        <div className={styles.container}>
            <BrainCircuit size={80} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
            <h1 className={styles.title}>Memory Game</h1>
            <p className={styles.description}>
                Test your memory skills! Find all matching pairs of cards.
                Flip two cards at a time and remember their positions.
            </p>
            <button className={styles.startBtn} onClick={onStart}>
                Start Game
            </button>
        </div>
    );
}
