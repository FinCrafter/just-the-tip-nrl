import MatchCard from '@/components/match/MatchCard'
import LadderTable from '@/components/ladder/LadderTable'
import { matches } from '@/data/mockMatches'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-10">

        <header className="space-y-2">
          <h1 className="text-5xl font-black tracking-tight">
            JUST THE TIP
          </h1>

          <p className="text-zinc-400">
            NRL Betting Analytics Platform
          </p>
        </header>

        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>

          <div>
            <LadderTable />
          </div>
        </section>
      </div>
    </main>
  )
}
