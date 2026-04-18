// src/components/ClueCard.jsx
export default function ClueCard({ number, text, isNew }) {
  return (
    <div className={`clue-card ${isNew ? "clue-card--new" : ""}`}>
      <span className="clue-card__num">#{number}</span>
      <p className="clue-card__text">{text}</p>
    </div>
  );
}
