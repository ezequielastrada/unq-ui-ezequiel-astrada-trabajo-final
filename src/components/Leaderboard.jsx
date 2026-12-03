import { useGame } from "../hooks/useGame";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { leaderboard } = useGame();

  return (
    <section className="leaderboard">
      <h3>🏆 Mejores puntajes</h3>
      {leaderboard.length === 0 ? (
        <p className="leaderboard-empty">Todavía no hay partidas jugadas.</p>
      ) : (
        <ol>
          {leaderboard.map((entry, i) => (
            <li key={entry.id}>
              <span className="lb-pos">{MEDALS[i] ?? `${i + 1}.`}</span>
              <span className="lb-score">{entry.score} pts</span>
              <span className="lb-words">{entry.words} palabras</span>
              <span className="lb-date">
                {new Date(entry.date).toLocaleDateString("es-AR")}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}