// components/GameOver.jsx
import { useGame } from "../hooks/useGame";

export default function GameOver() {
  const { words, score, resetGame } = useGame();
  return (
    <section className="game-over">
      <h2>¡Se acabó el tiempo!</h2>
      <p className="final-score">{score}</p>
      <p className="final-label">puntos</p>
      <p className="final-words">
        Encadenaste <b>{words.length}</b> {words.length === 1 ? "palabra" : "palabras"}
      </p>
      <button onClick={resetGame}>Jugar de nuevo</button>
    </section>
  );
}