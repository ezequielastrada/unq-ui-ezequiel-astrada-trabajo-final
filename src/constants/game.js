export const TURN_TIME = 15;

export const GAME_STATUS = {
  IDLE: "idle",
  PLAYING: "playing",
  FINISHED: "finished",
};

export const ERRORS = {
  NOT_FOUND: "La palabra no existe.",
  ALREADY_USED: "La palabra ya fue utilizada.",
  API_FAILED: "No se pudo validar la palabra. Probá de nuevo.",
  wrongChain: (letter) => `La palabra debe empezar con la letra "${letter}".`,
};

export const LEADERBOARD_KEY = "palabras-encadenadas-leaderboard";
export const LEADERBOARD_SIZE = 10;