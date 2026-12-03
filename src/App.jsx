import { GameProvider } from "./context/GameContext";
import { useGame } from "./hooks/useGame";
import { GAME_STATUS } from "./constants/game";
import GameInfo from "./components/GameInfo";
import WordChain from "./components/WordChain";
import WordForm from "./components/WordForm";
import GameOver from "./components/GameOver";
import Leaderboard from "./components/Leaderboard";

function Game() {
  const { status } = useGame();
  return (
    <main className="game">
      <h1>🔗 Palabras Encadenadas</h1>
      <GameInfo />
      <WordChain />
      {status === GAME_STATUS.FINISHED ? <GameOver /> : <WordForm />}
      {status !== GAME_STATUS.PLAYING && <Leaderboard />}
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