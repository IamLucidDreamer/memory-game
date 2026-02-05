"use client";

import { useMemoryGame } from '../hooks/useMemoryGame';
import WelcomeScreen from '../components/WelcomeScreen';
import GameBoard from '../components/GameBoard';
import GameControls from '../components/GameControls';
import WinModal from '../components/WinModal';

export default function Home() {
  const {
    cards,
    moves,
    timer,
    gameStatus,
    initializeGame,
    handleCardClick,
    resetGame
  } = useMemoryGame();

  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem',
      minHeight: '100vh'
    }}>
      {gameStatus === 'idle' ? (
        <WelcomeScreen onStart={initializeGame} />
      ) : (
        <>
          <GameControls
            moves={moves}
            timer={timer}
            onReset={resetGame}
          />
          <GameBoard
            cards={cards}
            onCardClick={handleCardClick}
          />
        </>
      )}

      {gameStatus === 'won' && (
        <WinModal
          moves={moves}
          timer={timer}
          onRestart={resetGame}
        />
      )}
    </main>
  );
}
