'use client'

import { useState } from 'react'
import { Switch, List } from 'antd-mobile'
import { FiBell, FiGlobe, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from 'next-themes'

export default function SettingsSection() {
  const [notifications, setNotifications] = useState(true)
  const [lang] = useState<'RU' | 'KG' | 'UZ'>('RU')
  const { theme, setTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 uppercase tracking-widest px-4 pt-4 pb-2">
        Настройки
      </p>
      <List>
        <List.Item
          prefix={<FiBell style={{ color: '#4A3FA0', fontSize: 17 }} />}
          extra={
            <Switch
              checked={notifications}
              onChange={setNotifications}
              style={{ '--height': '22px', '--width': '40px' } as React.CSSProperties}
            />
          }
        >
          Уведомления
        </List.Item>
        <List.Item
          prefix={<FiGlobe style={{ color: '#4A3FA0', fontSize: 17 }} />}
          extra={<span className="text-sm text-[#4A3FA0] font-medium">{lang}</span>}
        >
          Язык перевода
        </List.Item>
        <List.Item
          prefix={isDark
            ? <FiMoon style={{ color: '#4A3FA0', fontSize: 17 }} />
            : <FiSun style={{ color: '#4A3FA0', fontSize: 17 }} />
          }
          extra={
            <Switch
              checked={isDark}
              onChange={(val) => setTheme(val ? 'dark' : 'light')}
              style={{ '--height': '22px', '--width': '40px' } as React.CSSProperties}
            />
          }
        >
          {isDark ? 'Тёмная тема' : 'Светлая тема'}
        </List.Item>
      </List>
    </div>
  )
}