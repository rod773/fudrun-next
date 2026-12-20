import { GameProvider, GameScene } from '@/components/game'

/**
 * The React port's own page, moved off the root so that `/` can serve the
 * byte-identical static mirror of the reference (see app/route.ts). Same
 * markup it had at `/`.
 */
export default function Home() {
  return (
    <GameProvider>
      <GameScene />
    </GameProvider>
  )
}
