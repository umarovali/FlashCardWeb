'use client'

import { useTranslation } from 'react-i18next'
import { FiBook, FiLayers, FiZap } from 'react-icons/fi'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'

interface Stat {
  label: string
  value: number
  icon: React.ReactNode
  color: string
}

function StatItem({ stat }: { stat: Stat }) {
  const count = useAnimatedNumber(stat.value)
  return (
    <div className="bg-white/10 rounded-xl p-3 text-center">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2"
        style={{ backgroundColor: stat.color }}
      >
        {stat.icon}
      </div>
      <p className="text-white text-2xl font-semibold font-jakarta">{count}</p>
      <p className="text-white/60 text-xs mt-1 leading-tight">{stat.label}</p>
    </div>
  )
}

export default function StatsCard() {
  const { t } = useTranslation()

  const stats: Stat[] = [
    {
      label: t('home.words'),
      value: 124,
      icon: <FiBook size={16} color="white" />,
      color: 'rgba(255,215,0,0.3)',
    },
    {
      label: t('home.cards'),
      value: 48,
      icon: <FiLayers size={16} color="white" />,
      color: 'rgba(168,158,232,0.3)',
    },
    {
      label: t('home.streak'),
      value: 7,
      icon: <FiZap size={16} color="white" />,
      color: 'rgba(255,107,53,0.3)',
    },
  ]

  return (
    <div className="px-5 mb-5">
      <div
        className="bg-[#4A3FA0] rounded-2xl p-5"
        style={{ boxShadow: '0 8px 24px rgba(74,63,160,0.25)' }}
      >
        <p className="text-white/70 text-xs mb-3 uppercase tracking-widest">
          {t('home.progress')}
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