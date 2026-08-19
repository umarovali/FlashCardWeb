'use client'

import { useTranslation } from 'react-i18next'
import { FiCreditCard } from 'react-icons/fi'

export default function SubscriptionCard() {
  const { t } = useTranslation()

  return (
    <div
      className="bg-[#4A3FA0] rounded-2xl p-4 flex items-center justify-between"
      style={{ boxShadow: '0 8px 24px rgba(74,63,160,0.25)' }}
    >
      <div className="flex items-center gap-3">
        <FiCreditCard className="text-white/70" size={22} />
        <div>
          <p className="text-white/70 text-xs uppercase tracking-widest">
            {t('profile.currentPlan')}
          </p>
          <p className="text-white font-bold text-lg font-jakarta mt-0.5">
            {t('profile.free')}
          </p>
        </div>
      </div>
      <button className="bg-white text-[#4A3FA0] text-sm font-semibold px-4 py-2 rounded-xl">
        {t('profile.upgrade')}
      </button>
    </div>
  )
}