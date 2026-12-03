import { useState, useEffect, useCallback } from "react";
import { loadLeaderboard, saveLeaderboard } from "../services/leaderboardStorage";
import { LEADERBOARD_SIZE } from "../constants/game";

export function useLeaderboard() {
  const [entries, setEntries] = useState(loadLeaderboard);

  useEffect(() => {
    saveLeaderboard(entries);
  }, [entries]);

  const addScore = useCallback((score, words) => {
    const newEntry = {
      id: Date.now(),
      score,
      words,
      date: new Date().toISOString(),
    };
    setEntries((prev) =>
      [...prev, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, LEADERBOARD_SIZE)
    );
  }, []);

  return { entries, addScore };
}