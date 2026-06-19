'use client'

import { FiCreditCard } from 'react-icons/fi'

export default function SubscriptionCard() {
  return (
    <div
      className="bg-[#4A3FA0] rounded-2xl p-4 flex items-center justify-between"
      style={{ boxShadow: '0 8px 24px rgba(74,63,160,0.25)' }}
    >
      <div className="flex items-center gap-3">
        <FiCreditCard style={{ color: 'rgba(255,255,255,0.7)', fontSize: 22 }} />
        <div>
          <p className="text-white/70 text-xs uppercase tracking-widest">Текущий план</p>
          <p className="text-white font-bold text-lg font-jakarta mt-0.5">Бесплатно</p>
        </div>
      </div>
      <button className="bg-white text-[#4A3FA0] text-sm font-semibold px-4 py-2 rounded-xl">
        Улучшить
      </button>
    </div>
  )
}