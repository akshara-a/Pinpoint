// src/hooks/useGame.js
import { useState, useCallback } from "react";
import { generatePuzzle } from "../lib/gemini";

export const GAME_STATE = {
  IDLE: "idle",
  LOADING: "loading",
  PLAYING: "playing",
  WON: "won",
  LOST: "lost",
};

const MAX_GUESSES = 5;

export function useGame(apiKey) {
  const [gameState, setGameState] = useState(GAME_STATE.IDLE);
  const [puzzle, setPuzzle] = useState(null);
  const [revealedClues, setRevealedClues] = useState(1);
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [error, setError] = useState(null);
  const [score, setScore] = useState(null); // 1–5 (lower = better)

  const startGame = useCallback(async () => {
    if (!apiKey) {
      setError("Please enter your Gemini API key to play.");
      return;
    }
    setError(null);
    setGameState(GAME_STATE.LOADING);
    setGuesses([]);
    setRevealedClues(1);
    setCurrentGuess("");
    setScore(null);

    try {
      const data = await generatePuzzle(apiKey);
      setPuzzle(data);
      setGameState(GAME_STATE.PLAYING);
    } catch (e) {
      setError(e.message || "Failed to generate puzzle. Check your API key.");
      setGameState(GAME_STATE.IDLE);
    }
  }, [apiKey]);

  const submitGuess = useCallback(() => {
    if (!currentGuess.trim() || gameState !== GAME_STATE.PLAYING) return;

    const guess = currentGuess.trim();
    const isCorrect =
      guess.toLowerCase() === puzzle.topic.toLowerCase();

    const newGuesses = [...guesses, { text: guess, correct: isCorrect }];
    setGuesses(newGuesses);
    setCurrentGuess("");

    if (isCorrect) {
      setScore(revealedClues);
      setGameState(GAME_STATE.WON);
      return;
    }

    if (newGuesses.length >= MAX_GUESSES) {
      setGameState(GAME_STATE.LOST);
      return;
    }

    // Reveal next clue
    setRevealedClues((prev) => Math.min(prev + 1, MAX_GUESSES));
  }, [currentGuess, gameState, guesses, puzzle, revealedClues]);

  const skipClue = useCallback(() => {
    if (gameState !== GAME_STATE.PLAYING) return;
    if (revealedClues >= MAX_GUESSES) return;

    const newGuesses = [...guesses, { text: "(skipped)", correct: false, skipped: true }];
    setGuesses(newGuesses);

    if (newGuesses.length >= MAX_GUESSES) {
      setGameState(GAME_STATE.LOST);
      return;
    }

    setRevealedClues((prev) => Math.min(prev + 1, MAX_GUESSES));
  }, [gameState, guesses, revealedClues]);

  return {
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
  };
}
