import { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { premiumPlans, premiumPerks } from '../data/premium'
import { PremiumIcon, CheckCircleIcon } from '../components/Icons'
import { formatPrice } from '../utils/format'

export default function Premium() {
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuy = (plan) => {
    setSelected({
      title: `Telegram Premium - ${plan.title}`,
      subtitle: plan.duration,
      price: plan.price,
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
{premiumPlans.map((plan) => (
          <ProductCard
            key={plan.id}
            icon={<PremiumIcon className="h-6 w-6 text-tg-accent" />}
            title={plan.title}
            subtitle={`${formatPrice(plan.pricePerMonth, plan.currency)} / oyiga`}
            price={plan.price}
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
