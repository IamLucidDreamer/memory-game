import { useState, useEffect, useCallback } from 'react';
import { shuffleArray } from '../utils/shuffle';
import { vibrate, hapticPatterns } from '../utils/haptics';
import { playSound } from '../utils/audio';
import { Ghost, Heart, Star, Moon, Sun, Cloud, Snowflake, Zap } from 'lucide-react';

const ICONS = [Ghost, Heart, Star, Moon, Sun, Cloud, Snowflake, Zap];

export function useMemoryGame() {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isGameActive, setIsGameActive] = useState(false);
    const [isGameWon, setIsGameWon] = useState(false);
    const [gameStatus, setGameStatus] = useState('idle'); // idle, playing, won

    const initializeGame = useCallback(() => {
        const shuffledIcons = shuffleArray([...ICONS, ...ICONS]);
        const newCards = shuffledIcons.map((icon, index) => ({
            id: index,
            icon,
            isFlipped: false,
            isMatched: false,
        }));

        setCards(newCards);
        setFlippedCards([]);
        setMatchedPairs([]);
        setMoves(0);
        setTimer(0);
        setIsGameActive(true);
        setIsGameWon(false);
        setGameStatus('playing');
    }, []);

    const handleCardClick = useCallback((id) => {
        if (!isGameActive || flippedCards.length >= 2 || matchedPairs.includes(cards.find(c => c.id === id).icon)) {
            return;
        }

        const clickedCard = cards.find(c => c.id === id);

        // Prevent clicking already flipped or matched cards
        if (clickedCard.isFlipped || clickedCard.isMatched) return;

        vibrate(hapticPatterns.flip);
        playSound('flip');

        const newFlippedCards = [...flippedCards, clickedCard];
        setFlippedCards(newFlippedCards);

        setCards(prev => prev.map(card =>
            card.id === id ? { ...card, isFlipped: true } : card
        ));

        if (newFlippedCards.length === 2) {
            setMoves(prev => prev + 1);
            checkForMatch(newFlippedCards);
        }
    }, [cards, flippedCards, isGameActive, matchedPairs]);

    const checkForMatch = (currentFlipped) => {
        const [card1, card2] = currentFlipped;

        if (card1.icon === card2.icon) {
            vibrate(hapticPatterns.match);
            playSound('match');
            setMatchedPairs(prev => [...prev, card1.icon]);
            setCards(prev => prev.map(card =>
                card.icon === card1.icon ? { ...card, isMatched: true } : card
            ));
            setFlippedCards([]);
        } else {
            setTimeout(() => {
                vibrate(hapticPatterns.mismatch);
                playSound('mismatch');
                setCards(prev => prev.map(card =>
                    (card.id === card1.id || card.id === card2.id) ? { ...card, isFlipped: false } : card
                ));
                setFlippedCards([]);
            }, 1000);
        }
    };

    useEffect(() => {
        if (matchedPairs.length === ICONS.length && ICONS.length > 0) {
            vibrate(hapticPatterns.win);
            playSound('win');
            setIsGameWon(true);
            setIsGameActive(false);
            setGameStatus('won');
        }
    }, [matchedPairs]);

    useEffect(() => {
        let interval;
        if (isGameActive) {
            interval = setInterval(() => {
                setTimer(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isGameActive]);

    return {
        cards,
        flippedCards,
        matchedPairs,
        moves,
        timer,
        isGameActive,
        isGameWon,
        gameStatus,
        initializeGame,
        handleCardClick,
        resetGame: initializeGame
    };
}
