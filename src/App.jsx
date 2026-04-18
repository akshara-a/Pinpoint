// src/App.jsx
import { useState } from "react";
import ApiKeyGate from "./components/ApiKeyGate";
import ClueCard from "./components/ClueCard";
import GuessList from "./components/GuessList";
import ScoreBoard from "./components/ScoreBoard";
import { useGame, GAME_STATE } from "./hooks/useGame";
import { Briefcase, RefreshCcw, ChevronRight, SkipForward } from "lucide-react";

const MAX_GUESSES = 5;

export default function App() {
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("gemini_api_key") || ""
  );

  const {
    gameState,
    puzzle,
    revealedClues,
    guesses,
    currentGuess,
    setCurrentGuess,
    error,
    score,
    startGame,
    submitGuess,
    skipClue,
  } = useGame(apiKey);

  const isPlaying = gameState === GAME_STATE.PLAYING;
  const isLoading = gameState === GAME_STATE.LOADING;
  const isOver =
    gameState === GAME_STATE.WON || gameState === GAME_STATE.LOST;
  const isIdle = gameState === GAME_STATE.IDLE;

  // Show API key gate if no key yet
  if (!apiKey) {
    return (
      <div className="shell">
        <Header />
        <ApiKeyGate onSubmit={setApiKey} />
      </div>
    );
  }

  return (
    <div className="shell">
      <Header onReset={isPlaying ? startGame : undefined} />

      {/* Error banner */}
      {error && <div className="error-banner">{error}</div>}

      {/* IDLE / Start screen */}
      {isIdle && (
        <div className="start-screen">
          <p className="start-screen__sub">
            Guess the buzzword, skill, or concept from up to 5 AI-generated clues.
            <br />Fewer clues used = higher score.
          </p>
          <button className="btn btn--primary btn--lg" onClick={startGame}>
            Start New Puzzle
          </button>
          <button
            className="btn btn--ghost btn--sm"
            onClick={() => {
              localStorage.removeItem("gemini_api_key");
              setApiKey("");
            }}
          >
            Change API Key
          </button>
        </div>
      )}

      {/* LOADING */}
      {isLoading && (
        <div className="loading">
          <div className="loading__spinner" />
          <p>Gemini is crafting your clues…</p>
        </div>
      )}

      {/* PLAYING */}
      {isPlaying && puzzle && (
        <div className="game">
          <div className="game__meta">
            <span className="pill">
              Clue {Math.min(revealedClues, MAX_GUESSES)} / {MAX_GUESSES}
            </span>
            <span className="pill pill--ghost">
              {MAX_GUESSES - guesses.length} attempt{MAX_GUESSES - guesses.length !== 1 ? "s" : ""} left
            </span>
          </div>

          {/* Clue cards */}
          <div className="clues">
            {puzzle.clues.slice(0, revealedClues).map((clue, i) => (
              <ClueCard
                key={i}
                number={i + 1}
                text={clue}
                isNew={i === revealedClues - 1}
              />
            ))}
          </div>

          {/* Guess history */}
          <GuessList guesses={guesses} maxGuesses={MAX_GUESSES} />

          {/* Input row */}
          <div className="input-row">
            <input
              className="guess-input"
              type="text"
              placeholder="Type your guess…"
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitGuess()}
              autoFocus
            />
            <button className="btn btn--primary" onClick={submitGuess}>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Skip */}
          {revealedClues < MAX_GUESSES && (
            <button className="btn btn--ghost btn--sm skip-btn" onClick={skipClue}>
              <SkipForward size={13} /> Skip — reveal next clue
            </button>
          )}
        </div>
      )}

      {/* END SCREEN */}
      {isOver && puzzle && (
        <ScoreBoard
          won={gameState === GAME_STATE.WON}
          topic={puzzle.topic}
          score={score}
          onPlayAgain={startGame}
        />
      )}
    </div>
  );
}

function Header({ onReset }) {
  return (
    <header className="header">
      <div className="header__brand">
        <Briefcase size={22} />
        <span>Pinpoint</span>
      </div>
      {onReset && (
        <button className="btn btn--ghost btn--sm" onClick={onReset}>
          <RefreshCcw size={14} /> New Puzzle
        </button>
      )}
    </header>
  );
}
