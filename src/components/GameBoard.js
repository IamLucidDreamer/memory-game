import styles from './GameBoard.module.css';
import Card from './Card';

export default function GameBoard({ cards, onCardClick }) {
    return (
        <div className={styles.grid}>
            {cards.map(card => (
                <Card
                    key={card.id}
                    card={card}
                    onClick={onCardClick}
                />
            ))}
        </div>
    );
}
