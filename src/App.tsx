import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import PokemonDisplay from "./components/pokemon-display"
import PokemonForm from "./components/pokemon-form"
import PokemonResult from "./components/pokemon-result"
import Statistics from "./components/statistics";
// Hook
import { GameState, useGameManager } from "./hooks/use-game-manager"

const App = () => {

  const { 
    loadNewPokemon, 
    pokemon, 
    error, 
    loading, 
    handlePokemonNameSubmit, 
    gameState,
    stats,
    winRate,
    resetStats
  } = useGameManager()

  const { width, height } = useWindowSize(); 

  if(error) {
    return <div className="alert alert-danger text-center">{error}</div>
  }

  return (
    <div className="container py-3 mx-auto">
      {gameState === GameState.Correct && (
        <Confetti width={width} height={height} numberOfPieces={300} recycle={false} />
      )}
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <PokemonDisplay pokemon={pokemon} loading={loading} gameState={gameState} />
          <PokemonForm handlePokemonNameSubmit={handlePokemonNameSubmit} gameState={gameState} />
          <PokemonResult loadNewPokemon={loadNewPokemon} gameState={gameState} />
          <Statistics wins={stats.wins} losses={stats.losses} winRate={winRate} onReset={resetStats} />
        </div>
      </div>
    </div>
  )

}

export default App