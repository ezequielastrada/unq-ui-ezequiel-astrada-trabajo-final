// components/WordForm.jsx
import { useState } from "react";
import { useGame } from "../hooks/useGame";
import { stripAccents } from "../utils/text";

export default function WordForm() {
  const { words, submitWord, error, loading } = useGame();
  const [input, setInput] = useState("");

  const lastWord = words[words.length - 1];
  const nextLetter = lastWord && stripAccents(lastWord).slice(-1).toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitWord(input);
    setInput("");
  };

  return (
    <form className="word-form" onSubmit={handleSubmit}>
      {nextLetter && (
        <p className="hint">
          Tu palabra tiene que empezar con <span className="hint-letter">{nextLetter}</span>
        </p>
      )}
      <div className="form-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribí una palabra..."
          autoFocus
        />
        <button type="submit" disabled={loading}>
          {loading ? "..." : "Enviar"}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}