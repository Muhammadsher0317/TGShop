import { useState } from 'react'
import { CopyIcon, ShareIcon, StarIcon, PeopleIcon } from './Icons'

/**
 * Bottom sheet for the referral program ("Do'stlar").
 * UI only - copy/share buttons don't hit a real backend yet.
 */
export default function ReferralSheet({ referralCode, bonusStars, friendsCount, onClose }) {
  const [copied, setCopied] = useState(false)
  const link = `https://t.me/tgshop_bot?start=${referralCode}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4 shadow-card page-fade">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-tg-card2" />

        <h2 className="text-[18px] font-semibold text-tg-text">Do&apos;stlarni taklif qiling</h2>
        <p className="mt-1 text-[13px] text-tg-subtext">
          Har bir taklif qilingan do&apos;st uchun bonus Stars qabul qiling
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl2 bg-tg-card2 p-4 text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-2xl bg-tg-orange/15 text-tg-orange">
              <StarIcon className="h-5 w-5" />
            </div>
            <p className="mt-2 text-[18px] font-bold text-tg-text">{bonusStars}</p>
            <p className="text-[12px] text-tg-subtext">Bonus Stars</p>
          </div>
          <div className="rounded-xl2 bg-tg-card2 p-4 text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-2xl bg-tg-accent/15 text-tg-accent">
              <PeopleIcon className="h-5 w-5" />
            </div>
            <p className="mt-2 text-[18px] font-bold text-tg-text">{friendsCount}</p>
            <p className="text-[12px] text-tg-subtext">Taklif qilingan</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl2 bg-tg-card2 px-3.5 py-3">
          <p className="text-[12px] text-tg-subtext">Sizning referal havolangiz</p>
          <p className="mt-1 truncate text-[14px] font-medium text-tg-text">{link}</p>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={handleCopy}
            className="tap-scale flex flex-1 items-center justify-center gap-2 rounded-xl2 bg-tg-card2 py-3 text-[15px] font-semibold text-tg-text"
          >
            <CopyIcon className="h-5 w-5" />
            {copied ? 'Nusxalandi' : 'Nusxalash'}
          </button>
          <button className="tap-scale flex flex-1 items-center justify-center gap-2 rounded-xl2 bg-tg-accent py-3 text-[15px] font-semibold text-white">
            <ShareIcon className="h-5 w-5" />
            Ulashish
          </button>
        </div>
      </div>
    </div>
  )
}
