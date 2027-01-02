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
import ApplyPage from './components/ApplyPage'
import RulesPage from './components/RulesPage'
import WikiPage from './components/WikiPage'
import { isWiki } from './lib/wiki'
import { useServerStatus } from './hooks/useServerStatus'
import { usePage } from './hooks/usePage'

export default function App({ initialPage }) {
  const status = useServerStatus()
  const page = usePage(initialPage)

  return (
    <div className="min-h-screen bg-carbon-950">
      <Navbar status={status} />
      <main>
        {page === 'tienda' ? (
          <ShopPage />
        ) : page === 'legal' ? (
          <LegalPage />
        ) : isWiki(page) ? (
          <WikiPage page={page} />
        ) : page === 'reglas' ? (
          <RulesPage />
        ) : page === 'postulaciones' ? (
          <ApplyPage />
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


