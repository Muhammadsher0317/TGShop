import { useState } from 'react'
import Header from '../components/Header'
import PromoCodeCard from '../components/PromoCodeCard'
import ProductCard from '../components/ProductCard'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { usePromo } from '../context/PromoContext'
import { starsPackages } from '../data/stars'
import { premiumPlans } from '../data/premium'
import { StarIcon, PremiumIcon } from '../components/Icons'
import { formatPrice } from '../utils/format'

export default function Admin() {
  const { applyDiscount, appliedCode } = usePromo()
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuyStars = (pkg) => {
    setSelected({
      title: `${pkg.amount} Stars`,
      subtitle: 'Stars paketi',
      price: applyDiscount(pkg.price),
      originalPrice: appliedCode ? pkg.price : undefined,
      currency: pkg.currency,
    })
  }

  const handleBuyPremium = (plan) => {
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
    setToast({ message: 'Xarid muvaffaqiyatli yakunlandi', variant: 'success' })
  }

  return (
    <div className="page-fade">
      <Header title="Admin" subtitle="Stars va Premium paketlarini tezda sotib oling" showBack />

      <div className="space-y-3 px-4 py-4">
        <PromoCodeCard />

        <section className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-tg-text">Stars paketlari</h2>
              <p className="mt-1 text-[12px] text-tg-subtext">Tezkor chegirma bilan Stars sotib oling</p>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            {starsPackages.map((pkg) => (
              <ProductCard
                key={pkg.id}
                icon={<StarIcon className="h-6 w-6 text-tg-orange" />}
                title={`${pkg.amount} Stars`}
                subtitle="Har qanday Telegram botida ishlatish mumkin"
                price={applyDiscount(pkg.price)}
                originalPrice={appliedCode ? pkg.price : undefined}
                currency={pkg.currency}
                popular={pkg.popular}
                onBuy={() => handleBuyStars(pkg)}
              />
            ))}
          </div>
        </section>

        <section className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-tg-text">Premium plans</h2>
              <p className="mt-1 text-[12px] text-tg-subtext">Premium paketlarni chegirma bilan tanlang</p>
            </div>
          </div>

          <div className="mt-3 space-y-3">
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
                onBuy={() => handleBuyPremium(plan)}
              />
            ))}
          </div>
        </section>
      </div>

      <ConfirmSheet item={selected} onConfirm={handleConfirm} onClose={() => setSelected(null)} />
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
