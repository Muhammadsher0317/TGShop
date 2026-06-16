import { useState, useEffect } from 'react'
import { formatPrice } from '../utils/format'
import { usePromo } from '../context/PromoContext'
import { XCircleIcon } from './Icons'
import { useTelegramUser } from '../hooks/useTelegramUser'

export default function ConfirmSheet({ item, onConfirm, onClose }) {
  const { appliedCode, error, applyCode, clearCode, applyDiscount } = usePromo()
  const [promoValue, setPromoValue] = useState('')

  // "Kimga" tanlash: 'self' | 'friend'
  const [recipient, setRecipient] = useState('self')
  const [friendUsername, setFriendUsername] = useState('')

  const tgUser = useTelegramUser()

  // Sheet ochilganda holatni tozalash
  useEffect(() => {
    if (item) {
      setRecipient('self')
      setFriendUsername('')
    }
  }, [item])

  if (!item) return null

  const { title, subtitle, currency } = item
  const originalPrice = item.price
  const finalPrice = applyDiscount(originalPrice)
  const hasDiscount = finalPrice < originalPrice

  const displayUsername = recipient === 'self'
    ? (tgUser.username ?? tgUser.firstName ?? 'Siz')
    : (friendUsername ? `@${friendUsername}` : null)

  const canConfirm = recipient === 'self' || (recipient === 'friend' && friendUsername.trim().length > 0)

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    applyCode(promoValue)
    setPromoValue('')
  }

  const handleConfirm = () => {
    clearCode()
    onConfirm({ recipient, username: recipient === 'self' ? tgUser.rawUsername : friendUsername })
  }

  const handleClose = () => {
    clearCode()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={handleClose} />

      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4 shadow-card page-fade">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-tg-card2" />

        <h2 className="text-[18px] font-semibold text-tg-text">Xaridni tasdiqlash</h2>

        {/* Kimga */}
        <div className="mt-4 space-y-2">
          <p className="text-[12px] font-semibold text-tg-subtext">Kim uchun?</p>
          <div className="flex gap-2">
            <button
              onClick={() => setRecipient('self')}
              className={`tap-scale flex-1 rounded-xl py-2.5 text-[13px] font-semibold transition-colors ${
                recipient === 'self'
                  ? 'bg-tg-accent text-white'
                  : 'bg-tg-card2 text-tg-muted'
              }`}
            >
              O'zim uchun
            </button>
            <button
              onClick={() => setRecipient('friend')}
              className={`tap-scale flex-1 rounded-xl py-2.5 text-[13px] font-semibold transition-colors ${
                recipient === 'friend'
                  ? 'bg-tg-accent text-white'
                  : 'bg-tg-card2 text-tg-muted'
              }`}
            >
              Do'stim uchun
            </button>
          </div>

          {recipient === 'self' && (
            <div className="flex items-center gap-2 rounded-xl bg-tg-card2 px-3 py-2.5">
              <span className="text-[16px]">👤</span>
              <span className="text-[13px] font-medium text-tg-text">
                {tgUser.username
                  ? tgUser.username
                  : tgUser.firstName || 'Telegram foydalanuvchisi'}
              </span>
              <span className="ml-auto rounded-full bg-tg-green/15 px-2 py-0.5 text-[10px] font-semibold text-tg-green">Siz</span>
            </div>
          )}

          {recipient === 'friend' && (
            <div className="flex items-center gap-2 rounded-xl bg-tg-card2 px-3 py-1">
              <span className="text-tg-muted text-[15px] font-medium">@</span>
              <input
                type="text"
                value={friendUsername}
                onChange={e => setFriendUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                placeholder="do'stingiz username"
                autoFocus
                className="flex-1 bg-transparent py-2.5 text-[14px] text-tg-text outline-none placeholder:text-tg-muted"
              />
              {friendUsername && (
                <button onClick={() => setFriendUsername('')} className="text-tg-muted text-[18px] px-1">×</button>
              )}
            </div>
          )}
        </div>

        {/* Xarid ma'lumoti */}
        <div className="mt-3 rounded-xl2 bg-tg-card2 p-4">
          <p className="text-[15px] font-semibold text-tg-text">{title}</p>
          {subtitle && <p className="mt-0.5 text-[12px] text-tg-subtext">{subtitle}</p>}
          {displayUsername && (
            <p className="mt-1 text-[12px] text-tg-accent font-medium">{displayUsername} uchun</p>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-tg-divider pt-3">
            <span className="text-[13px] text-tg-subtext">Narx</span>
            <div className="text-right">
              {hasDiscount && (
                <p className="text-[12px] text-tg-muted line-through">
                  {formatPrice(originalPrice, currency)}
                </p>
              )}
              <p className="text-[17px] font-bold text-tg-text">{formatPrice(finalPrice, currency)}</p>
            </div>
          </div>
        </div>

        {/* Promo code */}
        <div className="mt-3">
          {appliedCode ? (
            <div className="flex items-center justify-between rounded-xl bg-tg-card2 px-3 py-2.5">
              <div>
                <p className="text-[13px] font-semibold text-tg-green">{appliedCode.code}</p>
                <p className="text-[11px] text-tg-subtext">{appliedCode.label} qo&apos;llanildi</p>
              </div>
              <button onClick={clearCode} className="tap-scale grid h-8 w-8 place-items-center rounded-full text-tg-muted">
                <XCircleIcon className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <input
                value={promoValue}
                onChange={(e) => setPromoValue(e.target.value)}
                placeholder="Promokod (ixtiyoriy)"
                className="flex-1 rounded-xl bg-tg-card2 px-3.5 py-2.5 text-[13px] text-tg-text placeholder:text-tg-muted outline-none focus:ring-2 focus:ring-tg-accent"
              />
              <button type="submit" className="tap-scale shrink-0 rounded-xl bg-tg-accent px-4 py-2.5 text-[13px] font-semibold text-white">
                Qo&apos;llash
              </button>
            </form>
          )}
          {error && <p className="mt-1.5 text-[11px] text-tg-orange">{error}</p>}
        </div>

        <p className="mt-3 text-center text-[12px] text-tg-subtext">
          To&apos;lov hamyon balansingizdan amalga oshiriladi
        </p>

        <div className="mt-4 flex gap-3">
          <button onClick={handleClose} className="tap-scale flex-1 rounded-xl2 bg-tg-card2 py-3 text-[15px] font-semibold text-tg-text">
            Bekor qilish
          </button>
          <button
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="tap-scale flex-1 rounded-xl2 bg-tg-accent py-3 text-[15px] font-semibold text-white disabled:opacity-40"
          >
            Tasdiqlash
          </button>
        </div>
      </div>
    </div>
  )
}
