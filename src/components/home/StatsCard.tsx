'use client'

import { FireFill, StarFill, ClockCircleOutline } from 'antd-mobile-icons'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'

interface Stat {
  label: string
  value: number
  icon: React.ReactNode
}

function StatItem({ stat }: { stat: Stat }) {
  const count = useAnimatedNumber(stat.value)
  return (
    <div className="bg-white/10 rounded-xl p-3 text-center">
      <div className="flex justify-center mb-1">{stat.icon}</div>
      <p className="text-white text-2xl font-semibold">{count}</p>
      <p className="text-white/60 text-xs mt-1 leading-tight">{stat.label}</p>
    </div>
  )
}

export default function StatsCard() {
  const stats: Stat[] = [
    {
      label: 'Слов выучено',
      value: 124,
      icon: <StarFill style={{ fontSize: 18, color: '#FFD700' }} />,
    },
    {
      label: 'Карточек',
      value: 48,
      icon: <ClockCircleOutline style={{ fontSize: 18, color: '#A89EE8' }} />,
    },
    {
      label: 'Дней подряд',
      value: 7,
      icon: <FireFill style={{ fontSize: 18, color: '#FF6B35' }} />,
    },
  ]

  return (
    <div className="px-5 mb-5">
      <div
        className="bg-[#4A3FA0] rounded-2xl p-5"
        style={{ boxShadow: '0 8px 24px rgba(74,63,160,0.25)' }}
      >
        <p className="text-white/70 text-xs mb-3 uppercase tracking-widest">
          Мой прогресс
        </p>
        <div className="grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <StatItem key={s.label} stat={s} />
          ))}
        </div>
      </div>
    </div>
  )
}