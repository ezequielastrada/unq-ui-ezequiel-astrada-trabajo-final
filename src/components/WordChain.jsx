// components/WordChain.jsx
import { Fragment } from "react";
import { useGame } from "../hooks/useGame";

export default function WordChain() {
  const { words } = useGame();

  if (words.length === 0) {
    return <div className="chain empty">¡Escribí la primera palabra para empezar!</div>;
  }

  return (
    <div className="chain">
      {words.map((word, i) => (
        <Fragment key={word}>
          {i > 0 && <span className="arrow">→</span>}
          <span className="chip">
            {word.slice(0, -1)}
            <b>{word.slice(-1)}</b>
          </span>
        </Fragment>
      ))}
    </div>
  );
}