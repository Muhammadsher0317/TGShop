import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import BalanceCard from '../components/BalanceCard'
import TopUpSheet from '../components/TopUpSheet'
import TransactionItem from '../components/TransactionItem'
import Toast from '../components/Toast'
import { walletData } from '../data/wallet'
import { purchaseHistory } from '../data/history'
import { ChevronRightIcon } from '../components/Icons'

export default function Wallet() {
  const navigate = useNavigate()
  const [showTopUp, setShowTopUp] = useState(false)
  const [toast, setToast] = useState(null)

  const recentTransactions = purchaseHistory.slice(0, 3)

  const handleSelectAmount = (amount) => {
    setShowTopUp(false)
    setToast({
      message: `Hisobingiz ${amount.toLocaleString('uz-UZ')} so'mga to'ldirildi`,
      variant: 'success',
    })
  }

  return (
    <div className="page-fade">
      <Header title="Hamyon" subtitle="Balansingiz va to'lovlar" />

      <div className="space-y-4 px-4 py-4">
        <BalanceCard
          balance={walletData.balance}
          currency={walletData.currency}
          username={walletData.username}
          onTopUp={() => setShowTopUp(true)}
        />

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-tg-text">So&apos;nggi tranzaksiyalar</h2>
            <button
              onClick={() => navigate('/history')}
              className="flex items-center text-[13px] font-medium text-tg-accent"
            >
              Barchasi
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {recentTransactions.map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </div>
        </section>
      </div>

      {showTopUp && (
        <TopUpSheet
          options={walletData.topupOptions}
          currency={walletData.currency}
          onSelect={handleSelectAmount}
          onClose={() => setShowTopUp(false)}
        />
      )}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
