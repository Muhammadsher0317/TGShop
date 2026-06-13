import { NavLink } from 'react-router-dom'
import { HomeIcon, StarIcon, PremiumIcon, WalletIcon, HistoryIcon } from './Icons'

const tabs = [
  { to: '/', label: 'Bosh sahifa', icon: HomeIcon, end: true },
  { to: '/stars', label: 'Stars', icon: StarIcon },
  { to: '/premium', label: 'Premium', icon: PremiumIcon },
  { to: '/wallet', label: 'Hamyon', icon: WalletIcon },
  { to: '/history', label: 'Tarix', icon: HistoryIcon },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-tg-divider bg-tg-card/95 backdrop-blur-sm pb-[max(env(safe-area-inset-bottom),8px)]">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2 pt-1.5">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `tap-scale flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                isActive ? 'text-tg-accent' : 'text-tg-muted'
              }`
            }
          >
            <Icon className="h-6 w-6" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
