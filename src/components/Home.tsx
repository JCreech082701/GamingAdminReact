import { useState, useEffect } from "react"
import type { Game } from "../types" // import type definitions
import GameCard from "./GameCard"

export default function Home() {
  const [games, setGames] = useState<Game[] | null>(null) // useState variable to store the games data from API
  const [error, setError] = useState<string | null>(null) // useState variable to store an error message
  const apiUrl = "https://localhost:7231/api/games" // API endpoint for games

  // fetch games from API
  useEffect(() => {
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`API returned ${response.status}`)
        return response.json()
      })
      .then((data: Game[]) => setGames(data))
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error)
    return <p className="rounded-lg bg-red-900/80 p-4">Could not load games: {error}</p>
  else if (!games)
    return <p>Loading...</p>
  else
    return (
      <>
        <h1 className="text-4xl pb-4">Games</h1>
        <div className="grid gap-4 lg:grid-cols-2">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </>
    )
}
