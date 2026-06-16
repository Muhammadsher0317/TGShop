import React from 'react'
import { NavLink } from 'react-router-dom'
import { HomeIcon, StarIcon, PremiumIcon, WalletIcon, HistoryIcon } from './Icons'
import { useLang } from '../context/LanguageContext'

export default function BottomNav() {
  const { t } = useLang()

  const tabs = [
    { to: '/',        label: t.home,    icon: HomeIcon,    end: true },
    { to: '/stars',   label: t.stars,   icon: StarIcon },
    { to: '/premium', label: t.premium, icon: PremiumIcon },
    { to: '/wallet',  label: t.wallet,  icon: WalletIcon },
    { to: '/history', label: t.history, icon: HistoryIcon },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 pb-[max(env(safe-area-inset-bottom),8px)]">
      <div className="absolute inset-0 bg-tg-card/80 backdrop-blur-xl border-t border-white/5" />
      <div className="relative mx-auto flex max-w-md items-stretch justify-between px-2 pt-2">
        {tabs.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `tap-scale flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-semibold transition-all duration-200 ${
                isActive ? 'text-tg-accent' : 'text-tg-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-200 ${isActive ? 'bg-tg-accent/15' : ''}`}>
                  {React.createElement(icon, {
                    className: `h-5 w-5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`,
                  })}
                </div>
                <span className={isActive ? 'gradient-text' : ''}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
