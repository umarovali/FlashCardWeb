'use client'

import ProfileHeader from '@/components/profile/ProfileHeader'
import AccountSection from '@/components/profile/AccountSection'
import SubscriptionCard from '@/components/profile/SubscriptionCard'
import SettingsSection from '@/components/profile/SettingsSection'
import InfoSection from '@/components/profile/InfoSection'
import { FiLogOut } from 'react-icons/fi'

const user = {
  firstName: 'Али',
  lastName: 'Умаров',
  phone: '+996 700 123 456',
  avatar: null,
  registeredAt: '12 Января 2025',
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen pb-24">
      <ProfileHeader
        firstName={user.firstName}
        lastName={user.lastName}
        phone={user.phone}
        registeredAt={user.registeredAt}
        avatar={user.avatar}
      />

      <div className="px-5 mt-5 flex flex-col gap-4">
        <AccountSection
          firstName={user.firstName}
          lastName={user.lastName}
          phone={user.phone}
        />
        <SubscriptionCard />
        <SettingsSection />
        <InfoSection />

        <button
          className="w-full py-3.5 rounded-2xl text-red-500 font-semibold bg-white flex items-center justify-center gap-2 mb-4"
          style={{ boxShadow: '0 4px 16px rgba(74,63,160,0.07)' }}
          onClick={() => {}}
        >
          <FiLogOut style={{ fontSize: 17 }} />
          Выйти из аккаунта
        </button>
      </div>
    </div>
  )
}