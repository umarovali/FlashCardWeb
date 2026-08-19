'use client'

import { useState } from 'react'
import { Switch, List } from 'antd-mobile'
import { FiBell, FiGlobe, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from 'next-themes'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '@/hooks/useLanguage'

export default function SettingsSection() {
  const { t } = useTranslation()
  const [notifications, setNotifications] = useState(true)
  const { theme, setTheme } = useTheme()
  const { currentLang, changeLanguage } = useLanguage()
  const isDark = theme === 'dark'

  return (
    <div
      className="bg-white dark:bg-[#1C1A2E] rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 dark:text-[#6B6880] uppercase tracking-widest px-4 pt-4 pb-2">
        {t('profile.settings')}
      </p>
      <List style={{ '--background': 'transparent', '--border-color': 'transparent' } as React.CSSProperties}>
        <List.Item
          prefix={<FiBell className="text-[#4A3FA0]" size={17} />}
          extra={
            <Switch
              checked={notifications}
              onChange={setNotifications}
              style={{ '--height': '22px', '--width': '40px' } as React.CSSProperties}
            />
          }
        >
          {t('profile.notifications')}
        </List.Item>
        <List.Item
          prefix={<FiGlobe className="text-[#4A3FA0]" size={17} />}
          extra={
            <div className="flex gap-1">
              {(['ru', 'kg', 'uz'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => changeLanguage(l)}
                  className={`px-2 py-0.5 rounded-full text-xs font-medium transition-all ${
                    currentLang === l
                      ? 'bg-[#4A3FA0] text-white'
                      : 'bg-[#F5F4FC] dark:bg-[#2A2840] text-[#4A3FA0] dark:text-[#A89EE8]'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          }
        >
          {t('profile.language')}
        </List.Item>
        <List.Item
          prefix={isDark
            ? <FiMoon className="text-[#4A3FA0]" size={17} />
            : <FiSun className="text-[#4A3FA0]" size={17} />
          }
          extra={
            <Switch
              checked={isDark}
              onChange={(val) => setTheme(val ? 'dark' : 'light')}
              style={{ '--height': '22px', '--width': '40px' } as React.CSSProperties}
            />
          }
        >
          {isDark ? t('profile.darkTheme') : t('profile.lightTheme')}
        </List.Item>
      </List>
    </div>
  )
}