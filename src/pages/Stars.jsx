import { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { starsPackages } from '../data/stars'
import { StarIcon } from '../components/Icons'

// 1 star narxi (eng kichik paket asosida)
const PRICE_PER_STAR = 270 // so'm

function CustomStarInput({ onBuy }) {
  const [amount, setAmount] = useState('')

  const num = parseInt(amount) || 0
  const price = num * PRICE_PER_STAR

  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, '')
    setAmount(val)
  }

  const handleBuy = () => {
    if (num < 1) return
    onBuy({ amount: num, price, currency: "so'm" })
    setAmount('')
  }

  return (
    <div className="mx-4 mb-1 rounded-xl2 bg-tg-card p-4 shadow-soft">
      <p className="mb-3 text-[14px] font-semibold text-tg-text">Ixtiyoriy miqdor</p>

      <div className="flex items-center gap-2 rounded-xl bg-tg-card2 px-3 py-1">
        <span className="text-[20px]">⭐</span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          value={amount}
          onChange={handleChange}
          placeholder="Stars miqdorini kiriting"
          className="flex-1 bg-transparent py-2.5 text-[15px] text-tg-text outline-none placeholder:text-tg-muted"
        />
        {amount !== '' && (
          <button onClick={() => setAmount('')} className="text-tg-muted text-[18px] px-1">×</button>
        )}
      </div>

      {num > 0 && (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-tg-accent/10 px-3 py-2.5">
          <div>
            <p className="text-[12px] text-tg-subtext">Jami narx</p>
            <p className="text-[17px] font-bold text-tg-accent">{price.toLocaleString()} so'm</p>
          </div>
          <p className="text-[11px] text-tg-muted">{PRICE_PER_STAR} so'm × {num}</p>
        </div>
      )}

      <button
        onClick={handleBuy}
        disabled={num < 1}
        className="tap-scale mt-3 w-full rounded-xl bg-tg-accent py-3 text-[14px] font-semibold text-white disabled:opacity-40"
      >
        {num > 0 ? `${num} Stars sotib olish` : 'Miqdor kiriting'}
      </button>
    </div>
  )
}

export default function Stars() {
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuy = (pkg) => {
    setSelected({
      title: `${pkg.amount} Stars`,
      subtitle: 'Stars paketi',
      price: pkg.price,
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

      <CustomStarInput onBuy={handleBuy} />

      <div className="space-y-3 px-4 py-4">
        {starsPackages.map((pkg) => (
          <ProductCard
            key={pkg.id}
            icon={<StarIcon className="h-6 w-6 text-tg-orange" />}
            title={`${pkg.amount} Stars`}
            subtitle="Har qanday Telegram botida ishlatish mumkin"
            price={pkg.price}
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
