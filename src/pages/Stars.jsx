import { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { useNavigate } from 'react-router-dom'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { starsPackages } from '../data/stars'
import { usePromo } from '../context/PromoContext'
import { StarIcon } from '../components/Icons'

export default function Stars() {
  const { applyDiscount, appliedCode } = usePromo()
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuy = (pkg) => {
    setSelected({
      title: `${pkg.amount} Stars`,
      subtitle: 'Stars paketi',
      price: applyDiscount(pkg.price),
      originalPrice: appliedCode ? pkg.price : undefined,
      currency: pkg.currency,
    })
  }

  const handleConfirm = () => {
    setSelected(null)
    setToast({ message: 'Xarid muvaffaqiyatli amalga oshirildi', variant: 'success' })
  }

  return (
    <div className="page-fade">
      <Header title="Stars" subtitle="Telegram Stars paketini tanlang" showBack />

      <div className="space-y-3 px-4 py-4">
        <div className="rounded-xl2 bg-tg-card p-3 shadow-soft">
          <button
            onClick={() => navigate('/promo')}
            className="tap-scale flex w-full items-center gap-3 text-left"
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-amber-500 text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.26 6.6 1.01-4.75 4.62 1.05 7.11L12 17.77 6.2 21.5l1.05-7.11-4.75-4.62 6.6-1.01z" /></svg>
            </div>
            <span className="flex-1 text-[15px] font-medium text-tg-text">Promokod va chegirmalar</span>
          </button>
        </div>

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
            onBuy={() => handleBuy(pkg)}
          />
        ))}
      </div>

      <ConfirmSheet item={selected} onConfirm={handleConfirm} onClose={() => setSelected(null)} />
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
