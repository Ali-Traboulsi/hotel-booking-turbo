export default function AiConcierge() {
  return (
    <>
      <h1>AI Concierge</h1>
      <p className="subtitle">
        The AI Concierge is a chat feature that answers natural-language
        questions about hotels. It runs <strong>entirely locally</strong> with
        no external API keys — just TypeScript functions processing the mock
        data.
      </p>

      <h2>How It Works</h2>
      <ol>
        <li>
          User sends a message via the chat UI at <code>/chat</code>
        </li>
        <li>
          The message is POSTed to <code>/api/chat</code>
        </li>
        <li>
          The API route calls <code>generateResponse()</code> from{" "}
          <code>lib/rag.ts</code>
        </li>
        <li>
          The RAG engine parses the user&apos;s intent, finds relevant hotels,
          and generates a formatted response
        </li>
        <li>
          The response is returned as a <code>ChatMessage</code> object
        </li>
      </ol>

      <pre>
        <code>{`User Message
     ↓
┌─────────────┐
│ parseIntent │  ← Regex-based intent classification
└──────┬──────┘
       ↓
┌─────────────────┐
│ Intent Handler  │  ← greeting / budget / luxury / search / ...
└──────┬──────────┘
       ↓
┌──────────────────┐
│ computeRelevance │  ← TF-IDF scoring against hotels.json
└──────┬───────────┘
       ↓
  Formatted Response`}</code>
      </pre>

      <h2>Intent Types</h2>
      <table>
        <thead>
          <tr>
            <th>Intent</th>
            <th>Trigger Examples</th>
            <th>Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>greeting</code>
            </td>
            <td>&quot;Hi&quot;, &quot;Hello&quot;, &quot;Good morning&quot;</td>
            <td>Welcome message with capability list</td>
          </tr>
          <tr>
            <td>
              <code>budget</code>
            </td>
            <td>&quot;Cheap hotels&quot;, &quot;Under $150&quot;</td>
            <td>
              Lists up to 5 cheapest hotels, optionally filtered by a price cap
            </td>
          </tr>
          <tr>
            <td>
              <code>luxury</code>
            </td>
            <td>
              &quot;Luxury hotels&quot;, &quot;5 star&quot;, &quot;Premium&quot;
            </td>
            <td>Lists hotels priced ≥$300/night, sorted by rating</td>
          </tr>
          <tr>
            <td>
              <code>search</code>
            </td>
            <td>&quot;Hotels in Paris&quot;, &quot;Tokyo&quot;</td>
            <td>Finds all hotels in the mentioned city</td>
          </tr>
          <tr>
            <td>
              <code>recommend</code>
            </td>
            <td>&quot;What do you recommend?&quot;, &quot;Best hotels&quot;</td>
            <td>Returns top 5 by rating</td>
          </tr>
          <tr>
            <td>
              <code>compare</code>
            </td>
            <td>&quot;Compare X and Y&quot;, &quot;X vs Y&quot;</td>
            <td>
              Side-by-side comparison of named hotels (or cheapest vs priciest)
            </td>
          </tr>
          <tr>
            <td>
              <code>info</code>
            </td>
            <td>&quot;How many hotels?&quot;, &quot;Total options&quot;</td>
            <td>Portfolio overview with stats</td>
          </tr>
          <tr>
            <td>
              <code>unknown</code>
            </td>
            <td>Anything else</td>
            <td>
              Falls back to TF-IDF relevance search; shows help if no matches
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Relevance Scoring</h2>
      <p>
        When the intent is <code>unknown</code> or a city search finds no exact
        match, the engine uses a TF-IDF-like scoring algorithm:
      </p>
      <pre>
        <code>{`function computeRelevance(query, hotel):
  for each token in query:
    if token in hotel.city  → +10 points
    if token in hotel.name  → +8 points
    matches in description  → +2 points each`}</code>
      </pre>
      <p>Hotels are ranked by total score and the top 3 are returned.</p>

      <h2>Chat UI Features</h2>
      <ul>
        <li>Message history stored in React state</li>
        <li>Typing indicator while waiting for the API response</li>
        <li>
          Suggestion chips for quick queries (e.g. &quot;Budget hotels&quot;,
          &quot;Hotels in Paris&quot;)
        </li>
        <li>
          Basic markdown rendering (<code>**bold**</code> and line breaks)
        </li>
        <li>Auto-scroll to latest message</li>
        <li>
          User messages in blue (right-aligned), assistant in gray
          (left-aligned)
        </li>
      </ul>

      <h2>Example Conversation</h2>
      <pre>
        <code>{`User: "Hi!"
Bot:  "Hello! 👋 I'm your AI Hotel Concierge.
       I know all about our 25 hotels across 10 destinations..."

User: "What's cheap in Tokyo?"
Bot:  "💰 Here are the best budget-friendly hotels...
       1. Tokyo Garden Inn — $120/night, ⭐ 4.1/5
       ..."

User: "Tell me more about Grand Azure Resort"
Bot:  "Based on your query, here's what I found:
       1. 🏨 Grand Azure Resort
          📍 Paris | 💰 $320/night | ⭐ 4.8/5
          ..."`}</code>
      </pre>

      <h2>Key Design Decisions</h2>
      <ul>
        <li>
          <strong>No external APIs:</strong> The entire system runs on local
          TypeScript functions. No OpenAI, no LLM services, no API keys needed.
        </li>
        <li>
          <strong>Deterministic:</strong> Same input always produces the same
          output (no randomness or temperature settings).
        </li>
        <li>
          <strong>Fast:</strong> Response time is under 10ms since it&apos;s
          just in-memory array operations.
        </li>
        <li>
          <strong>Extensible:</strong> New intents can be added by adding a
          regex pattern and handler in <code>lib/rag.ts</code>.
        </li>
      </ul>
    </>
  );
}
