import { Link } from "react-router"
import type { Game } from "../types"

// One game in the list on the Home page. The game comes in as a prop.

export default function GameCard({ game }: { game: Game }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-black/75 border border-white/20 p-4 transition hover:shadow-[0_0_14px_white]">
      <img
        src={game.imageUrl}
        alt={game.title}
        className="w-32 h-fit rounded-lg border-4 border-black shadow-[0_0_8px_white]"
      />
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl">{game.title}</h2>
        <p className="font-normal text-white/80">{game.synopsis}</p>

        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-white/15 px-3 py-1">{game.genre.title}</span>
          <span className="rounded-full bg-white/15 px-3 py-1">Rated {game.gamerRating.title}</span>
          <span className="rounded-full bg-white/15 px-3 py-1">{game.platform}</span>
        </div>

        <p className="text-sm text-white/70">
            {game.reviewCount} {game.reviewCount === 1 ? "review" : "reviews"}
        </p>

        <p className="text-xl">${game.price.toFixed(2)}</p>

        <Link
          to={`/games/${game.id}`}
          className="w-fit rounded-lg border border-white bg-black px-4 py-1 hover:bg-white hover:text-black"
        >
          View
        </Link>
      </div>
    </div>
  )
}
