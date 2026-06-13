import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import BalanceCard from '../components/BalanceCard'
import { walletData } from '../data/wallet'
import { starsPackages } from '../data/stars'
import { premiumPlans } from '../data/premium'
import { formatPrice } from '../utils/format'
import {
  StarIcon,
  PremiumIcon,
  ChevronRightIcon,
  TagIcon,
  GiftIcon,
} from '../components/Icons'

export default function Home() {
  const navigate = useNavigate()
  const featuredStars = starsPackages.find((p) => p.popular) ?? starsPackages[0]
  const featuredPremium = premiumPlans.find((p) => p.popular) ?? premiumPlans[0]

  return (
    <div className="page-fade">
      <Header title="Salom, TGShop! 👋" subtitle="Stars va Premium - bir necha soniyada" showProfile />

      <div className="space-y-4 px-4 py-4">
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
            className="tap-scale rounded-xl2 bg-tg-card p-4 text-left shadow-soft"
          >
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-tg-orange/15 text-tg-orange">
              <StarIcon className="h-6 w-6" />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-tg-text">Stars sotib olish</p>
            <p className="mt-0.5 text-[12px] text-tg-subtext">50 dan 1000 tagacha</p>
          </button>

          <button
            onClick={() => navigate('/premium')}
            className="tap-scale rounded-xl2 bg-tg-card p-4 text-left shadow-soft"
          >
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-tg-accent/15 text-tg-accent">
              <PremiumIcon className="h-6 w-6" />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-tg-text">Premium olish</p>
            <p className="mt-0.5 text-[12px] text-tg-subtext">1 oydan 12 oygacha</p>
          </button>
        </div>

        {/* Promo banner - discount promo code */}
        <div className="rounded-xl2 bg-gradient-to-br from-tg-orange/90 to-[#C97A1E] p-4 shadow-card">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/20 text-white">
              <TagIcon className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="text-[15px] font-semibold text-white">Promokod bilan chegirma oling</p>
              <p className="mt-0.5 text-[12px] text-white/85">
                <span className="font-semibold">TGSHOP10</span> kodi bilan Stars va Premium
                narxidan 10% chegirma
              </p>
              <button
                onClick={() => navigate('/stars')}
                className="tap-scale mt-3 rounded-xl bg-white/20 px-3.5 py-2 text-[12px] font-semibold text-white"
              >
                Promokodni qo&apos;llash
              </button>
            </div>
          </div>
        </div>

        {/* Featured Stars package */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-tg-text">Eng mashhur Stars paketi</h2>
            <button
              onClick={() => navigate('/stars')}
              className="flex items-center text-[13px] font-medium text-tg-accent"
            >
              Barchasi
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => navigate('/stars')}
            className="tap-scale flex w-full items-center gap-3 rounded-xl2 bg-tg-card p-4 shadow-soft"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-tg-orange/15 text-tg-orange">
              <StarIcon className="h-6 w-6" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[15px] font-semibold text-tg-text">
                {featuredStars.amount} Stars
              </p>
              <p className="text-[12px] text-tg-subtext">
                {formatPrice(featuredStars.price, featuredStars.currency)}
              </p>
            </div>
            <ChevronRightIcon className="h-5 w-5 text-tg-muted" />
          </button>
        </section>

        {/* Featured Premium plan */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-tg-text">Tavsiya etilgan Premium</h2>
            <button
              onClick={() => navigate('/premium')}
              className="flex items-center text-[13px] font-medium text-tg-accent"
            >
              Barchasi
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => navigate('/premium')}
            className="tap-scale flex w-full items-center gap-3 rounded-xl2 bg-tg-card p-4 shadow-soft"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-tg-accent/15 text-tg-accent">
              <GiftIcon className="h-6 w-6" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[15px] font-semibold text-tg-text">
                Telegram Premium - {featuredPremium.title}
              </p>
              <p className="text-[12px] text-tg-subtext">
                {formatPrice(featuredPremium.price, featuredPremium.currency)}
              </p>
            </div>
            <ChevronRightIcon className="h-5 w-5 text-tg-muted" />
          </button>
        </section>
      </div>
    </div>
  )
}
