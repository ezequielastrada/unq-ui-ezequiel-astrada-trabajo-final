import { GameProvider } from "./context/GameContext";
import { useGame } from "./hooks/useGame";
import GameInfo from "./components/GameInfo";
import WordChain from "./components/WordChain";
import WordForm from "./components/WordForm";
import GameOver from "./components/GameOver";
import { GAME_STATUS } from "./constants/game";

function Game() {
  const { status } = useGame();
  return (
    <main className="game">
      <h1>🔗 Palabras Encadenadas</h1>
      <GameInfo />
      <WordChain />
      {status === GAME_STATUS.FINISHED ? <GameOver /> : <WordForm />}
    </main>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}