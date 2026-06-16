import { formatPrice } from '../utils/format'

export default function ProductCard({
  icon,
  title,
  subtitle,
  price,
  originalPrice,
  currency,
  popular = false,
  buttonLabel = 'Sotib olish',
  onBuy,
}) {
  const hasDiscount = originalPrice && originalPrice > price

  return (
    <div className={`relative overflow-hidden rounded-xl3 bg-tg-card shadow-soft border transition-all ${
      popular ? 'border-tg-orange/30 shadow-glow-orange' : 'border-white/5'
    }`}>
      {popular && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-tg-orange/8 to-transparent pointer-events-none" />
          <span className="absolute right-3 top-3 rounded-full bg-gradient-gold px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
            🔥 Mashhur
          </span>
        </>
      )}

      <div className="flex items-center gap-3.5 p-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
          popular ? 'bg-tg-orange/20' : 'bg-tg-card2'
        }`}>
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold text-tg-text">{title}</p>
          {subtitle && <p className="mt-0.5 truncate text-[12px] text-tg-subtext">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/5 px-4 py-3">
        <div>
          {hasDiscount && (
            <p className="text-[11px] text-tg-muted line-through">{formatPrice(originalPrice, currency)}</p>
          )}
          <p className="text-[18px] font-bold text-tg-text leading-tight">{formatPrice(price, currency)}</p>
        </div>

        <button
          onClick={onBuy}
          className={`tap-scale rounded-xl2 px-5 py-2.5 text-[13px] font-bold text-white shadow-sm ${
            popular
              ? 'bg-gradient-gold'
              : 'bg-gradient-accent shadow-glow'
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  )
}
