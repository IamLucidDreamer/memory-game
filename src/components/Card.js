import styles from './Card.module.css';

export default function Card({ card, onClick }) {
    // If card is flipped or matched, we show the "back" (icon). 
    // We apply the 'flipped' class which rotates the card 180deg.
    const isFlipped = card.isFlipped || card.isMatched;

    return (
        <div className={styles.cardContainer} onClick={() => onClick(card.id)}>
            <div className={`${styles.card} ${isFlipped ? styles.flipped : ''}`}>
                {/* Front Face (Hidden State - Pattern/Color) */}
                <div className={`${styles.cardFace} ${styles.cardFront}`}>
                    {/* Optional pattern or logo */}
                </div>

                {/* Back Face (Revealed Icon) */}
                <div className={`${styles.cardFace} ${styles.cardBack} ${card.isMatched ? styles.matched : ''}`}>
                    {/* Render the icon component */}
                    {card.icon && <card.icon size={40} />}
                </div>
            </div>
        </div>
    );
}
