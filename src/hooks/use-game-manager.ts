import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Pokemon } from '../types/pokemon.interface';
import { pokemonService } from '../services/pokemon.service';

export const GameState = {
  Playing: "playing",
  Correct: "correct",
  Wrong: "wrong",
} as const;

export type GameState = (typeof GameState)[keyof typeof GameState];

const getInitialStats = (): { wins: number; losses: number } => {
  try {
    const stats = localStorage.getItem('pokemon-game-stats');
    return stats ? JSON.parse(stats) : { wins: 0, losses: 0 };
  } catch (error) {
    return { wins: 0, losses: 0 };
  }
};

export const useGameManager = () => {

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [gameState, setGameState] = useState<GameState>(GameState.Playing);

  const [stats, setStats] = useState(getInitialStats);

  useEffect(() => {
    localStorage.setItem('pokemon-game-stats', JSON.stringify(stats));
  }, [stats]);

  const handlePokemonNameSubmit = useCallback((userInput: string) => {
    if (!pokemon) return;

    const isValid = pokemonService.isPokemonNameValid(pokemon.name, userInput);

    if (isValid) {
      setGameState(GameState.Correct);
      setStats(prevStats => ({ ...prevStats, wins: prevStats.wins + 1 }));
    } else {
      setGameState(GameState.Wrong);
      setStats(prevStats => ({ ...prevStats, losses: prevStats.losses + 1 }));
    }

  }, [pokemon])

  const loadNewPokemon = useCallback(async () => {
    setLoading(true);
    setError(null);
    setGameState(GameState.Playing);
    try {
      const randomPokemon = await pokemonService.getRandonPokemon();
      setPokemon(randomPokemon);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error fetching pokemon. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  const resetStats = useCallback(() => {
    setStats({ wins: 0, losses: 0 });
  }, []);

  const winRate = useMemo(() => {
    const total = stats.wins + stats.losses;
    if (total === 0) return 0;
    return Math.round((stats.wins / total) * 100);
  }, [stats]);

  useEffect(() => {
    loadNewPokemon();
  }, [loadNewPokemon])

  return { pokemon, loading, error, loadNewPokemon, handlePokemonNameSubmit, gameState, stats, winRate, resetStats };
}