// src/lib/gemini.js
// Calls Gemma 4 31B (free via Google AI Studio) to generate a LinkedIn-themed puzzle

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemma-4-31b-it:generateContent";

const LINKEDIN_TOPICS = [
  "Product Manager",
  "Growth Hacking",
  "Agile Methodology",
  "Design Thinking",
  "B2B SaaS",
  "Venture Capital",
  "Personal Branding",
  "Tech Layoffs",
  "Remote Work",
  "Hustle Culture",
  "Networking",
  "Executive Coaching",
  "Thought Leadership",
  "Disruption",
  "Bootstrapping",
  "Angel Investor",
  "User Research",
  "Sprint Planning",
  "OKRs",
  "Imposter Syndrome",
  "LinkedIn Influencer",
  "Side Hustle",
  "Burnout",
  "Pivot",
  "Series A Funding",
  "Developer Advocate",
  "Startup Ecosystem",
  "Company Culture",
  "Tech Stack",
  "DevOps",
];

function pickRandomTopic() {
  return LINKEDIN_TOPICS[Math.floor(Math.random() * LINKEDIN_TOPICS.length)];
}

export async function generatePuzzle(apiKey) {
  const topic = pickRandomTopic();

  const prompt = `You are creating a "Pinpoint" style guessing game with a LinkedIn / professional world theme.

The secret answer is: "${topic}"

Generate exactly 5 clues that progressively get more obvious. 
- Clue 1: Very cryptic, abstract, metaphorical — hard to guess
- Clue 2: Slightly more revealing, still indirect
- Clue 3: A workplace or LinkedIn scenario hint
- Clue 4: A clearer professional context clue
- Clue 5: Almost a giveaway — a near-direct description

Rules:
- NEVER use the word "${topic}" or any direct part of it in any clue
- Each clue must be a single punchy sentence (max 15 words)
- Keep a wry, LinkedIn-savvy tone — subtle humor is welcome
- Clues must be standalone (not reference previous clues)

Respond ONLY with valid JSON in this exact shape:
{
  "topic": "${topic}",
  "clues": ["clue1", "clue2", "clue3", "clue4", "clue5"]
}`;

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 2048, // Gemma 4 needs more tokens — it thinks before responding
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(
      err?.error?.message || `Gemini API error: ${response.status}`
    );
  }

  const data = await response.json();

  // Gemma 4 is a thinking model — parts with thought:true are reasoning chains,
  // the actual response is the non-thought part. Concatenate all non-thought text.
  const parts = data.candidates?.[0]?.content?.parts || [];
  const raw = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");

  if (!raw.trim()) throw new Error("Empty response from model. Please try again.");

  // Extract the JSON object — works even if the model wraps it in ```json fences
  // or has any surrounding text (common with thinking models)
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Could not find JSON in model response.");

  const parsed = JSON.parse(jsonMatch[0]);

  if (!parsed.topic || !Array.isArray(parsed.clues) || parsed.clues.length < 5) {
    throw new Error("Unexpected response shape from Gemini.");
  }

  return parsed;
}