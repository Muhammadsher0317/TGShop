import { formatPrice, formatDate } from '../utils/format'
import {
  StarIcon,
  PremiumIcon,
  ArrowDownIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
} from './Icons'

const typeIcon = {
  stars: StarIcon,
  premium: PremiumIcon,
  topup: ArrowDownIcon,
}

const typeColor = {
  stars: 'bg-tg-orange/15 text-tg-orange',
  premium: 'bg-tg-accent/15 text-tg-accent',
  topup: 'bg-tg-green/15 text-tg-green',
}

const statusConfig = {
  success: { label: 'Muvaffaqiyatli', icon: CheckCircleIcon, className: 'bg-tg-green/15 text-tg-green' },
  pending: { label: 'Kutilmoqda', icon: ClockIcon, className: 'bg-tg-orange/15 text-tg-orange' },
  failed: { label: 'Bekor qilingan', icon: XCircleIcon, className: 'bg-[#E25656]/15 text-[#E25656]' },
}

export default function TransactionItem({ transaction }) {
  const Icon = typeIcon[transaction.type] ?? StarIcon
  const status = statusConfig[transaction.status] ?? statusConfig.success
  const StatusIcon = status.icon
  const isTopup = transaction.type === 'topup'

  return (
    <div className="flex items-center gap-3 rounded-xl2 bg-tg-card p-3.5 shadow-soft">
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${typeColor[transaction.type] ?? typeColor.stars}`}>
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-tg-text">{transaction.title}</p>
        <p className="mt-0.5 truncate text-[12px] text-tg-subtext">
          {transaction.subtitle} · {formatDate(transaction.date)}, {transaction.time}
        </p>
      </div>

      <div className="text-right">
        <p className={`text-[14px] font-semibold ${isTopup ? 'text-tg-green' : 'text-tg-text'}`}>
          {isTopup ? '+' : '-'}
          {formatPrice(transaction.amount, transaction.currency)}
        </p>
        <span className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${status.className}`}>
          <StatusIcon className="h-3 w-3" />
          {status.label}
        </span>
      </div>
    </div>
  )
}
