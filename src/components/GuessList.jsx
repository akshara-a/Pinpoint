// src/components/GuessList.jsx
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";

export default function GuessList({ guesses, maxGuesses }) {
  const slots = Array.from({ length: maxGuesses });

  return (
    <div className="guess-list">
      {slots.map((_, i) => {
        const g = guesses[i];
        return (
          <div
            key={i}
            className={`guess-slot ${
              g
                ? g.skipped
                  ? "guess-slot--skip"
                  : g.correct
                  ? "guess-slot--correct"
                  : "guess-slot--wrong"
                : "guess-slot--empty"
            }`}
          >
            {g ? (
              <>
                {g.correct ? (
                  <CheckCircle2 size={15} />
                ) : g.skipped ? (
                  <MinusCircle size={15} />
                ) : (
                  <XCircle size={15} />
                )}
                <span>{g.text}</span>
              </>
            ) : (
              <span className="guess-slot__placeholder">— attempt {i + 1}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
