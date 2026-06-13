import { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { useNavigate } from 'react-router-dom'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { premiumPlans, premiumPerks } from '../data/premium'
import { usePromo } from '../context/PromoContext'
import { PremiumIcon, CheckCircleIcon } from '../components/Icons'
import { formatPrice } from '../utils/format'

export default function Premium() {
  const { applyDiscount, appliedCode } = usePromo()
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuy = (plan) => {
    setSelected({
      title: `Telegram Premium - ${plan.title}`,
      subtitle: plan.duration,
      price: applyDiscount(plan.price),
      originalPrice: appliedCode ? plan.price : undefined,
      currency: plan.currency,
    })
  }

  const handleConfirm = () => {
    setSelected(null)
    setToast({ message: 'Premium obuna faollashtirildi', variant: 'success' })
  }

  return (
    <div className="page-fade">
      <Header title="Premium" subtitle="Telegram Premium tarifini tanlang" showBack />

      <div className="space-y-3 px-4 py-4">
        <div className="rounded-xl2 bg-tg-card p-3 shadow-soft">
          <button
            onClick={() => navigate('/promo')}
            className="tap-scale flex w-full items-center gap-3 text-left"
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-tg-accent text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 2.6 4.7 5.4.8-3.9 3.8.9 5.4L12 15.2 6.9 17.7l.9-5.4-3.9-3.8 5.4-.8z" /></svg>
            </div>
            <span className="flex-1 text-[15px] font-medium text-tg-text">Promokod va chegirmalar</span>
          </button>
        </div>

        {premiumPlans.map((plan) => (
          <ProductCard
            key={plan.id}
            icon={<PremiumIcon className="h-6 w-6 text-tg-accent" />}
            title={plan.title}
            subtitle={`${formatPrice(plan.pricePerMonth, plan.currency)} / oyiga`}
            price={applyDiscount(plan.price)}
            originalPrice={appliedCode ? plan.price : undefined}
            currency={plan.currency}
            popular={plan.popular}
            buttonLabel="Obuna bo'lish"
            onBuy={() => handleBuy(plan)}
          />
        ))}

        {/* Perks */}
        <section className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <h2 className="text-[15px] font-semibold text-tg-text">Premium imkoniyatlari</h2>
          <ul className="mt-3 space-y-2.5">
            {premiumPerks.map((perk) => (
              <li key={perk} className="flex items-center gap-2.5">
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-tg-green" />
                <span className="text-[14px] text-tg-text">{perk}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ConfirmSheet item={selected} onConfirm={handleConfirm} onClose={() => setSelected(null)} />
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
