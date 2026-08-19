'use client'

import { useRouter, usePathname } from 'next/navigation'
import { TabBar } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import {
  AppOutline,
  UnorderedListOutline,
  UserOutline,
  FillinOutline,
} from 'antd-mobile-icons'
import { FiCamera } from 'react-icons/fi'

export default function BottomNav() {
  const router = useRouter()
  const pathname = usePathname()
  const { t } = useTranslation()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="relative bg-white dark:bg-[#1C1A2E] border-t border-gray-100 dark:border-[#2A2840]">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
          <div className="w-14 h-14 rounded-full bg-[#4A3FA0] flex items-center justify-center"
            style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.4)' }}>
            <FiCamera size={24} color="white" />
          </div>
        </div>

        <TabBar
          activeKey={pathname}
          onChange={(key) => router.push(key)}
          style={{ paddingBottom: '8px' }}
        >
          <TabBar.Item key="/" icon={<AppOutline />} title={t('nav.home')} />
          <TabBar.Item key="/learn" icon={<FillinOutline />} title={t('nav.learn')} />
          <TabBar.Item key="/scan" icon={<span style={{ width: 56 }} />} title="" />
          <TabBar.Item key="/cards" icon={<UnorderedListOutline />} title={t('nav.cards')} />
          <TabBar.Item key="/profile" icon={<UserOutline />} title={t('nav.profile')} />
        </TabBar>
      </div>
    </div>
  )
}