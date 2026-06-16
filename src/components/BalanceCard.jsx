import { formatPrice } from '../utils/format'
import { ArrowUpRightIcon, WalletIcon } from './Icons'

export default function BalanceCard({ balance, currency, username, compact = false, onTopUp }) {
  if (compact) {
    return (
      <div className="relative overflow-hidden rounded-xl3 shadow-card">
        {/* gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A6BB5] via-[#3390EC] to-[#5BA8F0]" />
        {/* decorative circles */}
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -right-2 bottom-2 h-16 w-16 rounded-full bg-white/5" />

        <div className="relative flex items-center justify-between p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/60">Balans</p>
            <p className="mt-1.5 text-[26px] font-bold text-white tracking-tight">
              {formatPrice(balance, currency)}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <WalletIcon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-xl3 shadow-card">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A6BB5] via-[#3390EC] to-[#5BA8F0]" />
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
      <div className="absolute -left-6 bottom-0 h-28 w-28 rounded-full bg-white/5" />

      <div className="relative p-6">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <WalletIcon className="h-5 w-5 text-white" />
          </div>
          {username && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur-sm">
              {username}
            </span>
          )}
        </div>

        <p className="mt-5 text-[12px] font-semibold uppercase tracking-widest text-white/60">Joriy balans</p>
        <p className="mt-1 text-[34px] font-bold tracking-tight text-white">
          {formatPrice(balance, currency)}
        </p>

        <button
          onClick={onTopUp}
          className="tap-scale mt-5 flex w-full items-center justify-center gap-2 rounded-xl2 bg-white/20 py-3 text-[14px] font-bold text-white backdrop-blur-sm border border-white/10"
        >
          Hisobni to&apos;ldirish
          <ArrowUpRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
