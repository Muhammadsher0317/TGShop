import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import Header from '../components/Header'
import BalanceCard from '../components/BalanceCard'
import NewsSlider from '../components/NewsSlider'
import { walletData } from '../data/wallet'
import { starsPackages } from '../data/stars'
import { premiumPlans } from '../data/premium'
import { formatPrice } from '../utils/format'
import { StarIcon, PremiumIcon, ChevronRightIcon, GiftIcon } from '../components/Icons'

export default function Home() {
  const navigate = useNavigate()
  const { t } = useLang()
  const featuredStars   = starsPackages.find((p) => p.popular) ?? starsPackages[0]
  const featuredPremium = premiumPlans.find((p) => p.popular) ?? premiumPlans[0]

  return (
    <div className="page-fade">
      <Header title={t.greeting} subtitle={t.greetingSub} showProfile />

      <div className="space-y-4 px-4 py-4">
        <NewsSlider />

        <BalanceCard
          compact
          balance={walletData.balance}
          currency={walletData.currency}
          onTopUp={() => navigate('/wallet')}
        />

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/stars')}
            className="tap-scale group relative overflow-hidden rounded-xl3 bg-tg-card p-4 text-left shadow-soft border border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-tg-orange/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tg-orange/15">
              <StarIcon className="h-6 w-6 text-tg-orange" />
            </div>
            <p className="mt-3 text-[15px] font-bold text-tg-text">{t.stars}</p>
            <p className="mt-0.5 text-[11px] text-tg-subtext">50 — 1000 tagacha</p>
            <div className="mt-2 inline-block rounded-full bg-tg-orange/15 px-2 py-0.5 text-[10px] font-bold text-tg-orange">
              ⭐ Sotib olish
            </div>
          </button>

          <button
            onClick={() => navigate('/premium')}
            className="tap-scale group relative overflow-hidden rounded-xl3 bg-tg-card p-4 text-left shadow-soft border border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-tg-accent/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tg-accent/15">
              <PremiumIcon className="h-6 w-6 text-tg-accent" />
            </div>
            <p className="mt-3 text-[15px] font-bold text-tg-text">{t.premium}</p>
            <p className="mt-0.5 text-[11px] text-tg-subtext">1 — 12 oy</p>
            <div className="mt-2 inline-block rounded-full bg-tg-accent/15 px-2 py-0.5 text-[10px] font-bold text-tg-accent">
              👑 Obuna bo'lish
            </div>
          </button>
        </div>

        {/* Featured Stars */}
        <section>
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="text-[14px] font-bold text-tg-text">{t.featuredStar}</h2>
            <button onClick={() => navigate('/stars')} className="flex items-center gap-0.5 text-[12px] font-semibold text-tg-accent">
              {t.allPkgs} <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => navigate('/stars')}
            className="tap-scale flex w-full items-center gap-4 rounded-xl3 bg-tg-card p-4 shadow-soft border border-white/5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-gold shadow-glow-orange">
              <StarIcon className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[15px] font-bold text-tg-text">{featuredStars.amount} Stars</p>
              <p className="text-[12px] text-tg-subtext mt-0.5">{formatPrice(featuredStars.price, featuredStars.currency)}</p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-tg-card2">
              <ChevronRightIcon className="h-4 w-4 text-tg-muted" />
            </div>
          </button>
        </section>

        {/* Featured Premium */}
        <section>
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="text-[14px] font-bold text-tg-text">{t.featuredPrem}</h2>
            <button onClick={() => navigate('/premium')} className="flex items-center gap-0.5 text-[12px] font-semibold text-tg-accent">
              {t.allPkgs} <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => navigate('/premium')}
            className="tap-scale flex w-full items-center gap-4 rounded-xl3 bg-tg-card p-4 shadow-soft border border-white/5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-accent shadow-glow">
              <GiftIcon className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[15px] font-bold text-tg-text">Premium — {featuredPremium.title}</p>
              <p className="text-[12px] text-tg-subtext mt-0.5">{formatPrice(featuredPremium.price, featuredPremium.currency)}</p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-tg-card2">
              <ChevronRightIcon className="h-4 w-4 text-tg-muted" />
            </div>
          </button>
        </section>
      </div>
    </div>
  )
}
