import Header from '@/components/Header'
import LiveCounter from '@/components/LiveCounter'
import EconomicDamage from '@/components/EconomicDamage'
import JobsCard from '@/components/JobsCard'
import ShutdownHistory from '@/components/ShutdownHistory'
import NewsFeed from '@/components/NewsFeed'
import Sources from '@/components/Sources'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Header />
      <main className="pb-4">
        <LiveCounter />
        <EconomicDamage />
        <JobsCard />
        <ShutdownHistory />
        <NewsFeed />
      </main>
      <Sources />
    </div>
  )
}
