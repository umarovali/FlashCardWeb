'use client'

import { List } from 'antd-mobile';
import { FiUser, FiBookOpen, FiPhone, FiEdit2 } from 'react-icons/fi';

interface AccountSectionProps {
  firstName: string
  lastName: string
  phone: string
}

export default function AccountSection({
  firstName,
  lastName,
  phone,
}: AccountSectionProps) {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 uppercase tracking-widest px-4 pt-4 pb-2">
        Аккаунт
      </p>
      <List>
        <List.Item
          prefix={<FiUser style={{ color: '#4A3FA0', fontSize: 17 }} />}
          extra={<span className="text-sm text-gray-400">{firstName}</span>}
        >
          Имя
        </List.Item>
        <List.Item
          prefix={<FiBookOpen style={{ color: '#4A3FA0', fontSize: 17 }} />}
          extra={<span className="text-sm text-gray-400">{lastName}</span>}
        >
          Фамилия
        </List.Item>
        <List.Item
          prefix={<FiPhone style={{ color: '#4A3FA0', fontSize: 17 }} />}
          extra={<span className="text-sm text-gray-400">{phone}</span>}
        >
          Телефон
        </List.Item>
        <List.Item
          prefix={<FiEdit2 style={{ color: '#4A3FA0', fontSize: 17 }} />}
          arrow
          onClick={() => {}}
        >
          Редактировать профиль
        </List.Item>
      </List>
    </div>
  )
}