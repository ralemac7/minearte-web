import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Ranks from './components/Ranks'
import Faq from './components/Faq'
import DiscordCard from './components/DiscordCard'
import Footer from './components/Footer'
import { useServerStatus } from './hooks/useServerStatus'

export default function App() {
  const status = useServerStatus()

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar status={status} />
      <main>
        <Hero />
        <Features />
        <Ranks />
        <Faq />
        <DiscordCard />
      </main>
      <Footer />
    </div>
  )
}


