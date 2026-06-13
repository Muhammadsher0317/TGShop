import { formatPrice } from '../utils/format'
import { ArrowUpRightIcon, WalletIcon } from './Icons'

/**
 * Balance summary card.
 * `compact` renders a smaller version (used inline on Home),
 * the default renders the larger Wallet-page hero version.
 */
export default function BalanceCard({ balance, currency, username, compact = false, onTopUp }) {
  if (compact) {
    return (
      <div className="rounded-xl2 bg-gradient-to-br from-tg-accent to-tg-accentDark p-4 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-medium text-white/70">Balans</p>
            <p className="mt-1 text-[22px] font-bold text-white tracking-tight">
              {formatPrice(balance, currency)}
            </p>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
            <WalletIcon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl3 bg-gradient-to-br from-tg-accent to-tg-accentDark p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
          <WalletIcon className="h-5 w-5 text-white" />
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white">
          {username}
        </span>
      </div>

      <p className="mt-5 text-[13px] font-medium text-white/70">Joriy balans</p>
      <p className="mt-1 text-[32px] font-bold tracking-tight text-white">
        {formatPrice(balance, currency)}
      </p>

      <button
        onClick={onTopUp}
        className="tap-scale mt-5 flex w-full items-center justify-center gap-2 rounded-xl2 bg-white/15 py-3 text-[15px] font-semibold text-white"
      >
        Hisobni to&apos;ldirish
        <ArrowUpRightIcon className="h-4 w-4" />
      </button>
    </div>
  )
}
