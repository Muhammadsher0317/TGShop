import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon } from './Icons'
import { profileData } from '../data/profile'

/**
 * Telegram-style top header.
 * - On the Home page: shows a greeting + subtitle, plus a tappable
 *   avatar (top right) that opens the Profile page.
 * - On inner pages: shows a back button + page title.
 */
export default function Header({ title, subtitle, showBack = false, showProfile = false }) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 bg-tg-bg/95 backdrop-blur-sm px-4 pt-4 pb-3 border-b border-tg-divider">
      <div className="flex items-center gap-2">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            aria-label="Orqaga"
            className="tap-scale -ml-1 grid h-9 w-9 place-items-center rounded-full text-tg-text hover:bg-tg-card"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
        )}

        <div className="flex-1">
          <h1 className="text-[20px] font-semibold leading-tight text-tg-text">{title}</h1>
          {subtitle && <p className="text-[13px] text-tg-subtext mt-0.5">{subtitle}</p>}
        </div>

        {showProfile && (
          <button
            onClick={() => navigate('/profile')}
            aria-label="Profil"
            className="tap-scale grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-tg-accent to-tg-accentDark text-[14px] font-bold text-white"
          >
            {profileData.initials}
          </button>
        )}
      </div>
    </header>
  )
}
