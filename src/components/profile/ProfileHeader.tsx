'use client'

import { useState } from 'react'
import { CalendarOutline, EditSOutline } from 'antd-mobile-icons'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '@/hooks/useLanguage'

interface ProfileHeaderProps {
  firstName: string
  lastName: string
  phone: string
  registeredAt: string
  avatar: string | null
}

export default function ProfileHeader({
  firstName,
  lastName,
  phone,
  registeredAt,
  avatar,
}: ProfileHeaderProps) {
  const { t } = useTranslation()
  const { currentLang, changeLanguage } = useLanguage()
  const initials = `${firstName.slice(0, 1)}${lastName.slice(0, 1)}`

  return (
    <div className="px-5 pt-8 pb-6 bg-[#4A3FA0] relative overflow-hidden">
      <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/5"/>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/5"/>
      <div className="absolute top-4 right-32 w-16 h-16 rounded-full bg-white/5"/>

      <div className="flex items-center gap-4 relative z-10">
        {/* Аватар */}
        <div className="relative flex-shrink-0">
          {avatar ? (
            <img
              src={avatar}
              alt="avatar"
              className="w-20 h-20 rounded-2xl object-cover"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
            >
              <span className="text-white text-2xl font-bold font-jakarta">{initials}</span>
            </div>
          )}
          <button
            className="absolute -bottom-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
            onClick={() => {}}
          >
            <EditSOutline style={{ fontSize: 13, color: '#4A3FA0' }} />
          </button>
        </div>

        {/* Инфо */}
        <div className="flex flex-col gap-1">
          <p className="text-white/60 text-xs uppercase tracking-widest">
            {t('profile.title')}
          </p>
          <h2 className="text-xl font-bold text-white font-jakarta">
            {firstName} {lastName}
          </h2>
          <p className="text-white/70 text-sm">{phone}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <CalendarOutline style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }} />
            <p className="text-white/50 text-xs">
              {t('profile.registeredAt', { date: registeredAt })}
            </p>
          </div>
          <div className="flex gap-2 mt-3">
            {(['ru', 'kg', 'uz'] as const).map((l) => (
              <button
                key={l}
                onClick={() => changeLanguage(l)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  currentLang === l
                    ? 'bg-white text-[#4A3FA0]'
                    : 'bg-white/15 text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}