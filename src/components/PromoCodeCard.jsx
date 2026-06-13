import { useState } from 'react'
import { usePromo } from '../context/PromoContext'
import { TagIcon, XCircleIcon } from './Icons'

/**
 * Discount promo code input card.
 * Replaces the old "bonus stars" idea: users enter a code
 * to get a percentage or fixed discount on Stars/Premium prices.
 */
export default function PromoCodeCard() {
  const { appliedCode, error, applyCode, clearCode } = usePromo()
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    applyCode(value)
    setValue('')
  }

  return (
    <div className="rounded-xl2 bg-tg-card p-4 shadow-soft">
      <div className="flex items-center gap-2">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-tg-card2 text-tg-orange">
          <TagIcon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[15px] font-semibold text-tg-text">Promokod</p>
          <p className="text-[12px] text-tg-subtext">Chegirma kodini kiriting</p>
        </div>
      </div>

      {appliedCode ? (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-tg-card2 px-3 py-2.5">
          <div>
            <p className="text-[14px] font-semibold text-tg-green">{appliedCode.code}</p>
            <p className="text-[12px] text-tg-subtext">{appliedCode.label} qo&apos;llanildi</p>
          </div>
          <button
            onClick={clearCode}
            aria-label="Promokodni olib tashlash"
            className="tap-scale grid h-8 w-8 place-items-center rounded-full text-tg-muted hover:bg-white/5"
          >
            <XCircleIcon className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Masalan: TGSHOP10"
            className="flex-1 rounded-xl bg-tg-card2 px-3.5 py-2.5 text-[14px] text-tg-text placeholder:text-tg-muted outline-none focus:ring-2 focus:ring-tg-accent"
          />
          <button
            type="submit"
            className="tap-scale shrink-0 rounded-xl bg-tg-accent px-4 py-2.5 text-[14px] font-semibold text-white"
          >
            Qo&apos;llash
          </button>
        </form>
      )}

      {error && <p className="mt-2 text-[12px] text-tg-orange">{error}</p>}
    </div>
  )
}
