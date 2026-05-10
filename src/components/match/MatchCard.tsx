'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function MatchCard({ match }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-zinc-500">
            ROUND {match.round}
          </p>

          <h2 className="text-3xl font-bold mt-1">
            {match.homeTeam} vs {match.awayTeam}
          </h2>
        </div>

        <div className="text-right">
          <p className="text-zinc-400 text-sm">
            {match.venue}
          </p>

          <p className="text-zinc-500 text-sm">
            {match.time}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-zinc-800 rounded-2xl p-4">
          <p className="text-zinc-400 text-sm mb-1">
            Win Probability
          </p>

          <p className="text-4xl font-black text-green-400">
            {match.homeWinProbability}%
          </p>
        </div>

        <div className="bg-zinc-800 rounded-2xl p-4">
          <p className="text-zinc-400 text-sm mb-1">
            Predicted Score
          </p>

          <p className="text-4xl font-black">
            {match.homeScore} - {match.awayScore}
          </p>
        </div>
      </div>

      <Link
        href={`/matches/${match.slug}`}
        className="inline-flex bg-green-500 hover:bg-green-400 transition px-5 py-3 rounded-xl font-bold text-black"
      >
        View Match
      </Link>
    </motion.div>
  )
}
