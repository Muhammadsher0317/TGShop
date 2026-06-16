import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon } from './Icons'
import { useTelegramUser } from '../hooks/useTelegramUser'
import { useLang } from '../context/LanguageContext'

export default function Header({ title, subtitle, showBack = false, showProfile = false }) {
  const navigate = useNavigate()
  const tgUser = useTelegramUser()
  const { t } = useLang()

  return (
    <header className="sticky top-0 z-20 px-4 pt-4 pb-3">
      <div className="absolute inset-0 bg-tg-bg/80 backdrop-blur-xl border-b border-white/5" />

      <div className="relative flex items-center gap-2">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            aria-label="Orqaga"
            className="tap-scale -ml-1 flex h-9 w-9 items-center justify-center rounded-xl bg-tg-card2/80 text-tg-text"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
        )}

        <div className="flex-1">
          <h1 className="text-[19px] font-bold leading-tight text-tg-text tracking-tight">{title}</h1>
          {subtitle && <p className="text-[12px] text-tg-subtext mt-0.5">{subtitle}</p>}
        </div>

        {showProfile && (
          <button
            onClick={() => navigate('/profile')}
            aria-label="Profil"
            className="tap-scale flex items-center gap-2 rounded-full bg-tg-card/80 border border-white/10 pl-1 pr-2.5 py-1"
          >
            <div className="h-8 w-8 shrink-0 rounded-full overflow-hidden">
              {tgUser.photoUrl ? (
                <img src={tgUser.photoUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-tg-accent to-tg-accentDark text-[12px] font-bold text-white">
                  {tgUser.initials}
                </div>
              )}
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 5l7 7-7 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
    </header>
  )
}
