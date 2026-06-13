import { useMemo, useState } from 'react'
import Header from '../components/Header'
import TransactionItem from '../components/TransactionItem'
import { purchaseHistory } from '../data/history'

const filters = [
  { id: 'all', label: 'Hammasi' },
  { id: 'success', label: 'Muvaffaqiyatli' },
  { id: 'pending', label: 'Kutilmoqda' },
  { id: 'failed', label: 'Bekor qilingan' },
]

export default function History() {
  const [filter, setFilter] = useState('all')

  const items = useMemo(() => {
    if (filter === 'all') return purchaseHistory
    return purchaseHistory.filter((tx) => tx.status === filter)
  }, [filter])

  return (
    <div className="page-fade">
      <Header title="Tarix" subtitle="Barcha xaridlar tarixi" showBack />

      <div className="px-4 py-4">
        <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`tap-scale shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                filter === f.id
                  ? 'bg-tg-accent text-white'
                  : 'bg-tg-card text-tg-subtext'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {items.length > 0 ? (
          <div className="space-y-2.5">
            {items.map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl2 bg-tg-card p-6 text-center shadow-soft">
            <p className="text-[14px] text-tg-subtext">Bu bo&apos;limda xaridlar topilmadi</p>
          </div>
        )}
      </div>
    </div>
  )
}
