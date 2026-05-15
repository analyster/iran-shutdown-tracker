import Header from '@/components/Header'
import LiveCounter from '@/components/LiveCounter'
import EconomicDamage from '@/components/EconomicDamage'
import StatsCards from '@/components/StatsCards'
import VpnStats from '@/components/VpnStats'
import ShutdownHistory from '@/components/ShutdownHistory'
import Sources from '@/components/Sources'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <main className="py-4">
        <LiveCounter />
        <EconomicDamage />
        <StatsCards />
        <VpnStats />
        <ShutdownHistory />
      </main>

      <Sources />
    </div>
  )
}
