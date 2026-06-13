import { formatPrice } from '../utils/format'

/**
 * Bottom sheet shown when the user taps "Buy".
 * UI-only confirmation - wire `onConfirm` to a real payment flow later.
 */
export default function ConfirmSheet({ item, onConfirm, onClose }) {
  if (!item) return null

  const { title, subtitle, price, originalPrice, currency } = item
  const hasDiscount = originalPrice && originalPrice > price

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4 shadow-card page-fade">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-tg-card2" />

        <h2 className="text-[18px] font-semibold text-tg-text">Xaridni tasdiqlash</h2>

        <div className="mt-4 rounded-xl2 bg-tg-card2 p-4">
          <p className="text-[15px] font-semibold text-tg-text">{title}</p>
          {subtitle && <p className="mt-0.5 text-[12px] text-tg-subtext">{subtitle}</p>}

          <div className="mt-3 flex items-center justify-between border-t border-tg-divider pt-3">
            <span className="text-[13px] text-tg-subtext">Narx</span>
            <div className="text-right">
              {hasDiscount && (
                <p className="text-[12px] text-tg-muted line-through">
                  {formatPrice(originalPrice, currency)}
                </p>
              )}
              <p className="text-[17px] font-bold text-tg-text">{formatPrice(price, currency)}</p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[12px] text-tg-subtext">
          To&apos;lov hamyon balansingizdan amalga oshiriladi
        </p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={onClose}
            className="tap-scale flex-1 rounded-xl2 bg-tg-card2 py-3 text-[15px] font-semibold text-tg-text"
          >
            Bekor qilish
          </button>
          <button
            onClick={onConfirm}
            className="tap-scale flex-1 rounded-xl2 bg-tg-accent py-3 text-[15px] font-semibold text-white"
          >
            Tasdiqlash
          </button>
        </div>
      </div>
    </div>
  )
}
