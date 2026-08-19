'use client'

import { List } from 'antd-mobile'
import { FiInfo, FiMessageCircle, FiMail } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export default function InfoSection() {
  const { t } = useTranslation()

  return (
    <div
      className="bg-white dark:bg-[#1C1A2E] rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 dark:text-[#6B6880] uppercase tracking-widest px-4 pt-4 pb-2">
        {t('profile.info')}
      </p>
      <List style={{ '--background': 'transparent', '--border-color': 'transparent' } as React.CSSProperties}>
        <List.Item
          prefix={<FiInfo className="text-[#4A3FA0]" size={17} />}
          arrow
          onClick={() => {}}
        >
          {t('profile.about')}
        </List.Item>
        <List.Item
          prefix={<FiMessageCircle className="text-[#4A3FA0]" size={17} />}
          arrow
          onClick={() => {}}
        >
          {t('profile.faq')}
        </List.Item>
        <List.Item
          prefix={<FiMail className="text-[#4A3FA0]" size={17} />}
          arrow
          onClick={() => {}}
        >
          {t('profile.contact')}
        </List.Item>
      </List>
    </div>
  )
}