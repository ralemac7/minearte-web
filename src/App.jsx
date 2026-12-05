import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Ranks from './components/Ranks'
import Faq from './components/Faq'
import DiscordCard from './components/DiscordCard'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import { useServerStatus } from './hooks/useServerStatus'

export default function App() {
  const status = useServerStatus()

  return (
    <div className="min-h-screen bg-carbon-950">
      <Navbar status={status} />
      <main>
        <Hero />
        <Features />
        <Ranks />
        <Faq />
        <DiscordCard />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}


