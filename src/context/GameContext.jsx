import { createContext, useState, useEffect } from "react";
import { wordExists } from "../services/wordApi";
import { TURN_TIME, GAME_STATUS, ERRORS } from "../constants/game";
import { stripAccents } from "../utils/text";
import { useLeaderboard } from "../hooks/useLeaderboard";

export const GameContext = createContext();

export function GameProvider({ children }) {
  const [words, setWords] = useState([]);
  const [timeLeft, setTimeLeft] = useState(TURN_TIME);
  const [status, setStatus] = useState(GAME_STATUS.IDLE);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { entries: leaderboard, addScore } = useLeaderboard();

  const score = words.reduce((total, w) => total + w.length, 0);

  useEffect(() => {
    if (status !== GAME_STATUS.PLAYING) return;
    if (timeLeft === 0) {
      setStatus(GAME_STATUS.FINISHED);
      addScore(score, words.length);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [status, timeLeft, words.length, score, addScore]);

  const submitWord = async (rawWord) => {
    if (status === GAME_STATUS.FINISHED || loading) return;
    const word = rawWord.trim().toLowerCase(); // conserva la tilde
    if (!word) return;

    setError("");

    const lastWord = words[words.length - 1];
    const lastLetter = lastWord && stripAccents(lastWord).slice(-1);

    if (words.some((w) => stripAccents(w) === stripAccents(word))) {
      setError(ERRORS.ALREADY_USED);
      return;
    }
    if (lastWord && stripAccents(word)[0] !== lastLetter) {
      setError(ERRORS.wrongChain(lastLetter));
      return;
    }

    setLoading(true);
    try {
      const exists = await wordExists(word);
      if (!exists) {
        setError(ERRORS.NOT_FOUND);
        return;
      }
      setWords((prev) => [...prev, word]);
      setTimeLeft(TURN_TIME);
      setStatus(GAME_STATUS.PLAYING);
    } catch {
      setError(ERRORS.API_FAILED);
    } finally {
      setLoading(false);
    }
  };

  const resetGame = () => {
    setWords([]);
    setTimeLeft(TURN_TIME);
    setStatus(GAME_STATUS.IDLE);
    setError("");
  };

  return (
    <GameContext.Provider
      value={{
        words,
        score,
        timeLeft,
        turnTime: TURN_TIME,
        status,
        error,
        loading,
        leaderboard,
        submitWord,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}