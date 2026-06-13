import { formatPrice } from '../utils/format'

/**
 * Bottom sheet for adding balance. UI only - no real payment is processed.
 */
export default function TopUpSheet({ options, currency, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4 shadow-card page-fade">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-tg-card2" />

        <h2 className="text-[18px] font-semibold text-tg-text">Hisobni to&apos;ldirish</h2>
        <p className="mt-1 text-[13px] text-tg-subtext">Miqdorni tanlang</p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {options.map((amount) => (
            <button
              key={amount}
              onClick={() => onSelect(amount)}
              className="tap-scale rounded-xl2 bg-tg-card2 py-4 text-[15px] font-semibold text-tg-text"
            >
              {formatPrice(amount, currency)}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="tap-scale mt-4 w-full rounded-xl2 bg-tg-card2 py-3 text-[15px] font-semibold text-tg-text"
        >
          Bekor qilish
        </button>
      </div>
    </div>
  )
}
