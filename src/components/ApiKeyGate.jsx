// src/components/ApiKeyGate.jsx
import { useState } from "react";
import { KeyRound, ExternalLink } from "lucide-react";

export default function ApiKeyGate({ onSubmit }) {
  const [key, setKey] = useState(
    () => localStorage.getItem("gemini_api_key") || ""
  );

  const handleSubmit = () => {
    if (!key.trim()) return;
    localStorage.setItem("gemini_api_key", key.trim());
    onSubmit(key.trim());
  };

  return (
    <div className="key-gate">
      <div className="key-gate__icon">
        <KeyRound size={28} />
      </div>
      <h2 className="key-gate__title">Gemini API Key Required</h2>
      <p className="key-gate__desc">
        This game uses <strong>Google Gemini 1.5 Flash</strong> (free tier) to
        generate unique clues every round. Your key is stored only in your
        browser.
      </p>
      <a
        href="https://aistudio.google.com/app/apikey"
        target="_blank"
        rel="noreferrer"
        className="key-gate__link"
      >
        Get a free key from Google AI Studio <ExternalLink size={13} />
      </a>
      <div className="key-gate__input-row">
        <input
          type="password"
          placeholder="AIza..."
          value={key}
          onChange={(e) => setKey(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="key-gate__input"
          autoFocus
        />
        <button className="btn btn--primary" onClick={handleSubmit}>
          Save & Play
        </button>
      </div>
    </div>
  );
}
