'use client'

import { List } from 'antd-mobile'
import { FiInfo, FiMessageCircle, FiMail } from 'react-icons/fi'

export default function InfoSection() {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
    >
      <p className="text-xs text-gray-400 uppercase tracking-widest px-4 pt-4 pb-2">
        Информация
      </p>
      <List>
        <List.Item
          prefix={<FiInfo style={{ color: '#4A3FA0', fontSize: 17 }} />}
          arrow
          onClick={() => {}}
        >
          О приложении
        </List.Item>
        <List.Item
          prefix={<FiMessageCircle style={{ color: '#4A3FA0', fontSize: 17 }} />}
          arrow
          onClick={() => {}}
        >
          Часто задаваемые вопросы
        </List.Item>
        <List.Item
          prefix={<FiMail style={{ color: '#4A3FA0', fontSize: 17 }} />}
          arrow
          onClick={() => {}}
        >
          Связаться с нами
        </List.Item>
      </List>
    </div>
  )
}