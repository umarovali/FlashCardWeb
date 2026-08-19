'use client'

import { List } from 'antd-mobile'
import { FiUser, FiBookOpen, FiPhone, FiEdit2 } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

interface AccountSectionProps {
  firstName: string
  lastName: string
  phone: string
}

export default function AccountSection({ firstName, lastName, phone }: AccountSectionProps) {
  const { t } = useTranslation()

  return (
    <div
      className="bg-white dark:bg-[#1C1A2E] rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 dark:text-[#6B6880] uppercase tracking-widest px-4 pt-4 pb-2">
        {t('profile.account')}
      </p>
      <List style={{ '--background': 'transparent', '--border-color': 'transparent' } as React.CSSProperties}>
        <List.Item
          prefix={<FiUser className="text-[#4A3FA0]" size={17} />}
          extra={<span className="text-sm text-gray-400 dark:text-[#6B6880]">{firstName}</span>}
        >
          {t('profile.firstName')}
        </List.Item>
        <List.Item
          prefix={<FiBookOpen className="text-[#4A3FA0]" size={17} />}
          extra={<span className="text-sm text-gray-400 dark:text-[#6B6880]">{lastName}</span>}
        >
          {t('profile.lastName')}
        </List.Item>
        <List.Item
          prefix={<FiPhone className="text-[#4A3FA0]" size={17} />}
          extra={<span className="text-sm text-gray-400 dark:text-[#6B6880]">{phone}</span>}
        >
          {t('profile.phone')}
        </List.Item>
        <List.Item
          prefix={<FiEdit2 className="text-[#4A3FA0]" size={17} />}
          arrow
          onClick={() => {}}
        >
          {t('profile.editProfile')}
        </List.Item>
      </List>
    </div>
  )
}