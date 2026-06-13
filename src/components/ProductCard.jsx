import { formatPrice } from '../utils/format'

/**
 * Generic product card used by the Stars and Premium pages.
 *
 * @param {object} props
 * @param {React.ReactNode} props.icon - leading icon/badge
 * @param {string} props.title - main title, e.g. "100 Stars" or "3 oy"
 * @param {string} [props.subtitle] - secondary line, e.g. per-month price
 * @param {number} props.price - final price to display
 * @param {number} [props.originalPrice] - original price before discount (shown struck through)
 * @param {string} props.currency
 * @param {boolean} [props.popular] - shows a "Mashhur" badge
 * @param {string} [props.buttonLabel]
 * @param {() => void} props.onBuy
 */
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
    <div className="relative rounded-xl2 bg-tg-card p-4 shadow-soft">
      {popular && (
        <span className="absolute -top-2.5 right-4 rounded-full bg-tg-orange px-2.5 py-1 text-[11px] font-semibold text-[#1A1300]">
          Mashhur
        </span>
      )}

      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-tg-card2">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px] font-semibold text-tg-text">{title}</p>
          {subtitle && <p className="mt-0.5 truncate text-[12px] text-tg-subtext">{subtitle}</p>}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          {hasDiscount && (
            <p className="text-[12px] text-tg-muted line-through">
              {formatPrice(originalPrice, currency)}
            </p>
          )}
          <p className="text-[17px] font-bold text-tg-text">{formatPrice(price, currency)}</p>
        </div>

        <button
          onClick={onBuy}
          className="tap-scale rounded-xl2 bg-tg-accent px-5 py-2.5 text-[14px] font-semibold text-white"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  )
}
