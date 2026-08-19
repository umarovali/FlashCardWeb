import BrandHeader from '@/components/home/BrandHeader'
import UserHeader from '@/components/home/UserHeader'
import StatsCard from '@/components/home/StatsCard'
import RecentSets from '@/components/home/RecentSets'

const user = {
  firstName: 'Али',
  lastName: 'Умаров',
  avatar: null,
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F4FC] dark:bg-[#13111F]">
      <BrandHeader />
      <UserHeader
        firstName={user.firstName}
        lastName={user.lastName}
        avatar={user.avatar}
      />
      <StatsCard />
      <RecentSets />
    </div>
  )
}