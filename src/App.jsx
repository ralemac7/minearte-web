import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Ranks from './components/Ranks'
import Faq from './components/Faq'
import DiscordCard from './components/DiscordCard'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import ShopPage from './components/shop/ShopPage'
import LegalPage from './components/LegalPage'
import { useServerStatus } from './hooks/useServerStatus'

export default function App() {
  const status = useServerStatus()
  // dos páginas estáticas: no hace falta un router
  const isShop = window.location.pathname.startsWith('/tienda')
  const isLegal = window.location.pathname.startsWith('/legal')

  return (
    <div className="min-h-screen bg-carbon-950">
      <Navbar status={status} />
      <main>
        {isShop ? (
          <ShopPage />
        ) : isLegal ? (
          <LegalPage />
        ) : (
          <>
            <Hero />
            <Features />
            <Ranks />
            <Faq />
            <DiscordCard />
          </>
        )}
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}


