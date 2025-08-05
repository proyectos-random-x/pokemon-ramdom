import type { GameState } from "../hooks/use-game-manager"
import type { Pokemon } from "../types/pokemon.interface"
import Spinner from "../components/spinner"

interface Props {
  pokemon: Pokemon | null
  loading: boolean
  gameState: GameState
}

const PokemonDisplay = ({pokemon, loading, gameState}: Props) => {

  const showAnswer = gameState !== "playing"
  const image = pokemon?.image
  const name = pokemon?.name
  console.log(name)
  return (
    <div className="card border-0 mb-3">
      <div className="card-header bg-transparent border-0 text-center">
        <h1>{showAnswer ? name?.toUpperCase() : '¿Quien es ese pokemon?'}</h1>
      </div>
      <div className="card-body" style={{ height: "300px" }}>
        {loading ? (
          <Spinner />
          ) : (
            <img src={image} alt="quien es" className="aspect-ratio h-100 ratio-1x1 img-fluid mx-auto d-block" style={{
              aspectRatio: "1 / 1",
              filter: showAnswer ? 'none' : 'brightness(0)',
              transition: 'filter 0.5s ease-in-out',
            }} />
        )}
      </div>
    </div>
  )
}
export default PokemonDisplay