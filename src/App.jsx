import { Routes, Route } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { PromoProvider } from './context/PromoContext'
import { LanguageProvider } from './context/LanguageContext'
import Home from './pages/Home'
import Stars from './pages/Stars'
import Premium from './pages/Premium'
import Wallet from './pages/Wallet'
import History from './pages/History'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import Promo from './pages/Promo'
import Discounts from './pages/Discounts'
import Identification from './pages/Identification'

export default function App() {
  return (
    <LanguageProvider><PromoProvider>
      <div className="min-h-screen bg-tg-bg font-sans text-tg-text">
        <div className="mx-auto max-w-md pb-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stars" element={<Stars />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="/promo" element={<Promo />} />
            <Route path="/discounts" element={<Discounts />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/history" element={<History />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/identification" element={<Identification />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </PromoProvider></LanguageProvider>
  )
}
