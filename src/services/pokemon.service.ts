import type { Pokemon } from "../types/pokemon.interface"
// opcional
const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon"
const MAX_POKEMON_COUNT = 151

const fakePromise = <T>(data: T, delay = 1000): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data)
    }, delay)
  })
}

const getRandonPokemon = async (): Promise<Pokemon> => {
  const pokemonId = Math.floor(Math.random() * MAX_POKEMON_COUNT) + 1
  const response = await fetch(`${POKEMON_API_URL}/${pokemonId}`)

  await fakePromise(null, 2000) // Simulate network delay

  if(!response.ok) {
    throw new Error(`Error fetching pokemon ${pokemonId}`)
  }

  // Obtenemos toda la información
  const { 
    id, 
    name, 
    sprites: {
      other: {
        "official-artwork": { front_default: image }
      }
    }
  } = await response.json()
  
  return { id, name, image }
}

const normalizePokemonName = (name: string): string => {
  return name
  .toLocaleLowerCase()
  .trim()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]/g, "")
}

const isPokemonNameValid = (pokemonName: string, userInput: string): boolean => {
  const normalizedPokemonName = normalizePokemonName(pokemonName)
  const normalizedUserInput = normalizePokemonName(userInput)

  return normalizedPokemonName === normalizedUserInput
}

export const pokemonService = {
  getRandonPokemon,
  isPokemonNameValid
}