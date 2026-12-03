import { LEADERBOARD_KEY } from "../constants/game";

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return []; // dato corrupto o localStorage no disponible
  }
}

export function saveLeaderboard(entries) {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
  } catch {
    // si no se puede guardar, el juego sigue funcionando igual
  }
}