# Pinpoint

A daily-style guessing game powered by **Google Gemma 4 31B** (free via Google AI Studio).  
Guess the buzzword/concept from up to 5 AI-generated clues. Fewer clues = higher score.

---

## Features

- Gemma 4 generates unique clues every round
- 5 progressive hints (cryptic to obvious)
- Skip clue mechanic to trade points for help
- Score tracking + share button
- API key stored in browser localStorage (never sent to a server)

---

## Local Development

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/pinpoint.git
cd linkedin-pinpoint
npm install
```

### 2. Get a free API key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with Google -> **Create API Key**
3. Copy the key



> **Note:** The app currently accepts the key entered in-browser (saved to localStorage), for local dev — just enter the key in the UI.

### 4. Run

```bash
npm run dev
# → http://localhost:5173
```

---

## Project Structure

```
src/
  lib/
    gemini.js          # Gemma API call + prompt
  hooks/
    useGame.js         # All game state logic
  components/
    ApiKeyGate.jsx     # API key entry screen
    ClueCard.jsx       # Animated clue card
    GuessList.jsx      # Previous guesses tracker
    ScoreBoard.jsx     # End-game results + share
  App.jsx              # Main orchestrator
  index.css            # All styles (CSS variables)
  main.jsx
```