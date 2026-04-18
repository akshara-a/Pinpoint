// src/components/ScoreBoard.jsx
import { Trophy, RotateCcw, Share2 } from "lucide-react";

const SCORE_LABELS = {
  1: ["🔥 First Clue!", "Pinpoint oracle. Probably named your title 'Visionary'."],
  2: ["⚡ Two Clues!", "Sharp as a well-crafted open-to-work banner."],
  3: ["👍 Three Clues", "Solid. Mid-level professional energy."],
  4: ["🤔 Four Clues", "Got there eventually. 'Open to feedback'."],
  5: ["😅 Five Clues", "Needed all the hints. We've all been there."],
};

export default function ScoreBoard({ won, topic, score, onPlayAgain }) {
  const [label, tagline] = won
    ? SCORE_LABELS[score] || SCORE_LABELS[5]
    : ["💀 Out of Guesses", "The term eluded you this round. Upskill!"];

  const shareText = won
    ? `Pinpoint 🎯\n${label}\nGuessed "${topic}" in ${score}/5 clue${score > 1 ? "s" : ""}!\n`
    : `Pinpoint 💀\nCouldn't guess "${topic}" in 5 tries!\n`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ text: shareText }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText).then(() =>
        alert("Copied to clipboard!")
      );
    }
  };

  return (
    <div className={`scoreboard ${won ? "scoreboard--won" : "scoreboard--lost"}`}>
      <div className="scoreboard__icon">
        {won ? <Trophy size={40} /> : <span style={{ fontSize: 40 }}>💀</span>}
      </div>
      <h2 className="scoreboard__label">{label}</h2>
      <p className="scoreboard__tagline">{tagline}</p>
      <div className="scoreboard__answer">
        The answer was:{" "}
        <strong>{topic}</strong>
      </div>
      {won && (
        <div className="score-dots">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`score-dot ${i < score ? "score-dot--used" : "score-dot--unused"}`}
            />
          ))}
        </div>
      )}
      <div className="scoreboard__actions">
        <button className="btn btn--primary" onClick={onPlayAgain}>
          <RotateCcw size={15} /> Play Again
        </button>
        <button className="btn btn--ghost" onClick={handleShare}>
          <Share2 size={15} /> Share
        </button>
      </div>
    </div>
  );
}
