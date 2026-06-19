import BrandHeader from '@/components/home/BrandHeader'
import UserHeader from '@/components/home/UserHeader'
import StatsCard from '@/components/home/StatsCard'
import RecentSets from '@/components/home/RecentSets'

export default function Home() {
  return (
    <div className="min-h-screen">
      <BrandHeader />
      <UserHeader name="Умаров" />
      <StatsCard />
      <RecentSets />
    </div>
  )
}