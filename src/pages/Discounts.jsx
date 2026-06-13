import Header from '../components/Header'
import { promoCodes } from '../data/wallet'

export default function Discounts() {
  return (
    <div className="page-fade">
      <Header title="Chegirmalar" subtitle="Mavjud promokodlar" showBack />

      <div className="px-4 py-4 space-y-3">
        {Object.entries(promoCodes).map(([code, info]) => (
          <div key={code} className="rounded-xl2 bg-tg-card p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[15px] font-semibold text-tg-text">{code}</p>
                <p className="mt-0.5 text-[12px] text-tg-subtext">{info.label}</p>
              </div>
              <div className="text-right">
                {info.type === 'percent' ? (
                  <p className="text-[15px] font-bold text-tg-text">{info.value}%</p>
                ) : (
                  <p className="text-[15px] font-bold text-tg-text">{info.value} so'm</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
