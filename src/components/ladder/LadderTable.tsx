import { ladder } from '@/data/mockLadder'

export default function LadderTable() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <h2 className="text-2xl font-bold mb-6">
        LIVE NRL LADDER
      </h2>

      <div className="space-y-2">
        {ladder.map((team) => (
          <div
            key={team.rank}
            className="grid grid-cols-5 items-center bg-zinc-800 rounded-xl px-4 py-3"
          >
            <div className="font-black text-green-400">
              {team.rank}
            </div>

            <div className="col-span-2 font-semibold">
              {team.team}
            </div>

            <div className="text-zinc-400">
              {team.record}
            </div>

            <div className="text-right font-bold">
              {team.points}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
