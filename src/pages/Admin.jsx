import { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import ConfirmSheet from '../components/ConfirmSheet'
import Toast from '../components/Toast'
import { starsPackages } from '../data/stars'
import { premiumPlans } from '../data/premium'
import { StarIcon, PremiumIcon } from '../components/Icons'
import { formatPrice } from '../utils/format'

const PRICE_PER_STAR = 270 // so'm

/* ─── Username input ─── */
function UsernameInput({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-tg-card2 px-3 py-1">
      <span className="text-tg-muted text-[15px] font-medium">@</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
        placeholder="username"
        className="flex-1 bg-transparent py-2.5 text-[15px] text-tg-text outline-none placeholder:text-tg-muted"
      />
      {value && (
        <button onClick={() => onChange('')} className="text-tg-muted text-[18px] px-1">×</button>
      )}
    </div>
  )
}

/* ─── Custom Stars block ─── */
function CustomStarsBlock({ username, onBuy }) {
  const [amount, setAmount] = useState('')
  const num = parseInt(amount) || 0
  const price = num * PRICE_PER_STAR

  return (
    <div className="mt-3 rounded-xl bg-tg-card2 p-3 space-y-2.5">
      <p className="text-[12px] font-semibold text-tg-subtext">Ixtiyoriy miqdor</p>

      <div className="flex items-center gap-2 rounded-xl bg-tg-bg px-3 py-1">
        <span className="text-[18px]">⭐</span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          value={amount}
          onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
          placeholder="Stars miqdori"
          className="flex-1 bg-transparent py-2.5 text-[14px] text-tg-text outline-none placeholder:text-tg-muted"
        />
        {amount && (
          <button onClick={() => setAmount('')} className="text-tg-muted text-[18px] px-1">×</button>
        )}
      </div>

      {num > 0 && (
        <div className="flex items-center justify-between rounded-xl bg-tg-accent/10 px-3 py-2">
          <p className="text-[14px] font-bold text-tg-accent">{price.toLocaleString()} so'm</p>
          <p className="text-[11px] text-tg-muted">{PRICE_PER_STAR} × {num}</p>
        </div>
      )}

      <button
        disabled={num < 1 || !username}
        onClick={() => onBuy({ amount: num, price, currency: "so'm" })}
        className="tap-scale w-full rounded-xl bg-tg-accent py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
      >
        {!username ? 'Username kiriting' : num < 1 ? 'Miqdor kiriting' : `${num} Stars sotish`}
      </button>
    </div>
  )
}

/* ─── Custom Premium block ─── */
function CustomPremiumBlock({ username, onBuy }) {
  const [months, setMonths] = useState('')
  const num = parseInt(months) || 0
  // Oylar ko'p bo'lsa chegirma boradi
  const pricePerMonth = num >= 12 ? 62000 : num >= 6 ? 71000 : num >= 3 ? 79000 : 89000
  const price = num * pricePerMonth

  return (
    <div className="mt-3 rounded-xl bg-tg-card2 p-3 space-y-2.5">
      <p className="text-[12px] font-semibold text-tg-subtext">Ixtiyoriy muddat</p>

      <div className="flex items-center gap-2 rounded-xl bg-tg-bg px-3 py-1">
        <span className="text-[18px]">👑</span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={24}
          value={months}
          onChange={e => setMonths(e.target.value.replace(/\D/g, ''))}
          placeholder="Necha oy (1–24)"
          className="flex-1 bg-transparent py-2.5 text-[14px] text-tg-text outline-none placeholder:text-tg-muted"
        />
        {months && (
          <button onClick={() => setMonths('')} className="text-tg-muted text-[18px] px-1">×</button>
        )}
      </div>

      {num > 0 && (
        <div className="flex items-center justify-between rounded-xl bg-tg-accent/10 px-3 py-2">
          <p className="text-[14px] font-bold text-tg-accent">{price.toLocaleString()} so'm</p>
          <p className="text-[11px] text-tg-muted">{pricePerMonth.toLocaleString()} × {num} oy</p>
        </div>
      )}

      <button
        disabled={num < 1 || !username}
        onClick={() => onBuy({
          title: `Telegram Premium - ${num} oy`,
          subtitle: `${num} oylik`,
          price,
          currency: "so'm",
        })}
        className="tap-scale w-full rounded-xl bg-tg-accent py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
      >
        {!username ? 'Username kiriting' : num < 1 ? 'Muddat kiriting' : `${num} oy Premium sotish`}
      </button>
    </div>
  )
}

export default function Admin() {
  const [username, setUsername] = useState('')
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const handleBuyStars = (pkg) => {
    setSelected({
      title: `${pkg.amount} Stars`,
      subtitle: username ? `@${username} uchun` : 'Stars paketi',
      price: pkg.price,
      currency: pkg.currency,
    })
  }

  const handleBuyPremium = (plan) => {
    setSelected({
      title: plan.title ?? `Telegram Premium - ${plan.subtitle ?? ''}`,
      subtitle: username ? `@${username} uchun` : (plan.duration ?? plan.subtitle),
      price: plan.price,
      currency: plan.currency,
    })
  }

  const handleConfirm = () => {
    setSelected(null)
    setToast({ message: 'Xarid muvaffaqiyatli yakunlandi', variant: 'success' })
  }

  return (
    <div className="page-fade">
      <Header title="Admin" subtitle="Stars va Premium paketlarini sotib oling" showBack />

      <div className="space-y-3 px-4 py-4">

        {/* Username */}
        <div className="rounded-xl2 bg-tg-card p-4 shadow-soft space-y-2">
          <p className="text-[14px] font-semibold text-tg-text">Foydalanuvchi</p>
          <p className="text-[12px] text-tg-subtext">Kim uchun sotib olayapsiz?</p>
          <UsernameInput value={username} onChange={setUsername} />
          {username && (
            <p className="text-[12px] text-tg-green">✓ @{username}</p>
          )}
        </div>

        {/* Stars */}
        <section className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <h2 className="text-[15px] font-semibold text-tg-text">⭐ Stars paketlari</h2>
          <p className="mt-0.5 text-[12px] text-tg-subtext mb-3">Tayyor paket yoki ixtiyoriy miqdor</p>

          <div className="space-y-3">
            {starsPackages.map((pkg) => (
              <ProductCard
                key={pkg.id}
                icon={<StarIcon className="h-6 w-6 text-tg-orange" />}
                title={`${pkg.amount} Stars`}
                subtitle="Har qanday Telegram botida ishlatish mumkin"
                price={pkg.price}
                currency={pkg.currency}
                popular={pkg.popular}
                onBuy={() => handleBuyStars(pkg)}
              />
            ))}
          </div>

          <CustomStarsBlock username={username} onBuy={handleBuyStars} />
        </section>

        {/* Premium */}
        <section className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <h2 className="text-[15px] font-semibold text-tg-text">👑 Premium paketlar</h2>
          <p className="mt-0.5 text-[12px] text-tg-subtext mb-3">Tayyor paket yoki ixtiyoriy muddat</p>

          <div className="space-y-3">
            {premiumPlans.map((plan) => (
              <ProductCard
                key={plan.id}
                icon={<PremiumIcon className="h-6 w-6 text-tg-accent" />}
                title={plan.title}
                subtitle={`${formatPrice(plan.pricePerMonth, plan.currency)} / oyiga`}
                price={plan.price}
                currency={plan.currency}
                popular={plan.popular}
                buttonLabel="Sotish"
                onBuy={() => handleBuyPremium(plan)}
              />
            ))}
          </div>

          <CustomPremiumBlock username={username} onBuy={handleBuyPremium} />
        </section>
      </div>

      <ConfirmSheet item={selected} onConfirm={handleConfirm} onClose={() => setSelected(null)} />
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
