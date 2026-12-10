import { useState, useEffect } from "react"
import { useParams, Link } from "react-router"
import type { Game } from "../types"

export default function GameDetails() {

  // Get the game id from the URL using React Router
  const id = useParams().id

  const [game, setGame] = useState<Game | null>(null) // the game from the API
  const [error, setError] = useState<string | null>(null)
  const apiUrl = `https://localhost:7231/api/games/${id}` // API endpoint for one game

  // fetch the game details from API
  useEffect(() => {
    fetch(apiUrl)
      .then((response) => {
        if (response.status === 404) throw new Error("Game not found")
        if (!response.ok) throw new Error(`API returned ${response.status}`)
        return response.json()
      })
      .then((data: Game) => setGame(data))
      .catch((err: Error) => setError(err.message))
  }, [apiUrl])

  if (error)
    return <p className="rounded-lg bg-red-900/80 p-4">{error}</p>
  else if (!game)
    return <p>Loading...</p>

  // The API returns every review, so only show the ones the critic chose to publish
  const reviews = (game.reviews ?? []).filter((r) => r.isPublished)

  // Label / value rows for the details box
  const rows: [string, string][] = [
    ["Synopsis", game.synopsis],
    ["Genre", game.genre.title],
    ["Platform", game.platform],
    ["Rating", game.gamerRating.title],
    ["Achievements", game.achievements],
    ["Released", new Date(game.releaseDate).toLocaleDateString()],
    ["Price", `$${game.price.toFixed(2)}`],
  ]

  return (
    <div>
      <Link to="/" className="inline-block rounded-lg border border-white bg-black px-4 py-1 hover:bg-white hover:text-black">
        &larr; Back to games
      </Link>

      <h1 className="text-4xl py-4">{game.title}</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <img
            src={game.imageUrl}
            alt={game.title}
            className="w-3/4 rounded-3xl border-[12px] border-black shadow-[0_0_8px_white]"
          />
        </div>

        <dl className="md:col-span-2 grid grid-cols-[9rem_1fr] gap-y-2 rounded-2xl border-2 border-white p-5 shadow-[0_0_10px_white] bg-black/60 h-fit">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt>{label}:</dt>
              <dd className="font-normal">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h2 className="text-2xl pt-8 pb-3">Reviews ({reviews.length})</h2>
      {reviews.length === 0 && <p className="font-normal">No reviews yet.</p>}
      <div className="grid gap-3">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-2xl bg-black/75 border border-white/20 p-4">
            <p className="text-xl text-yellow-300" aria-label={`${review.rating} out of 5`}>
              {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
            </p>
            <p className="font-normal py-1">{review.description}</p>
            <p className="text-sm text-white/60">
              {review.user?.name ?? "Anonymous"} on {new Date(review.createdDate).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
