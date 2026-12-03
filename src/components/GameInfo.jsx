import { useGame } from "../hooks/useGame";
import { GAME_STATUS } from "../constants/game";

export default function GameInfo() {
  const { score, timeLeft, turnTime, status } = useGame();
  const idle = status === GAME_STATUS.IDLE;
  const danger = status === GAME_STATUS.PLAYING && timeLeft <= 5;
  const percent = idle ? 100 : (timeLeft / turnTime) * 100;

  return (
    <section className="info">
      <div className="stat">
        <span className="stat-label">Puntaje</span>
        <span className="stat-value">{score}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Tiempo</span>
        <span className={`stat-value ${danger ? "danger" : ""}`}>
          {idle ? "--" : timeLeft}
        </span>
      </div>
      <div className="timer">
        <div
          className={`timer-fill ${danger ? "danger" : ""}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </section>
  );
}