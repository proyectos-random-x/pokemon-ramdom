import { useState } from "react"
import type { FormEvent, ChangeEvent } from "react"
import type { GameState } from "../hooks/use-game-manager"

interface Props {
  handlePokemonNameSubmit: (userInput: string) => void
  gameState: GameState
}

const PokemonForm = ({handlePokemonNameSubmit, gameState}: Props) => {

  const [inputValue, setInputValue] = useState("")
  const isPlaying = gameState !== "playing"

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const getValue = inputValue?.trim()

    if(!getValue) {
      console.log("No hay valor")
      return
    }
    handlePokemonNameSubmit(getValue.toLowerCase())
    setInputValue("")
  }

  return (
    <form className="p-3" onSubmit={handleSubmit}>
      <div className="input-group">
        <input type="text" className="form-control" placeholder="¿Quien es ese pokemon?" aria-label="¿Quien es ese pokemon?" value={inputValue} onChange={handleInputChange} autoFocus disabled={isPlaying} />
        <button className="btn btn-dark" type="submit" disabled={!inputValue.trim() || isPlaying}>Adivinar</button>
      </div>
    </form>
  )
}
export default PokemonForm