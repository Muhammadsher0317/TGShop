import { useState, useEffect, useRef } from 'react'

const NEWS = [
  { id: 1, emoji: '⭐', title: 'Stars narxlari yangilandi!', body: "Yangi narxlar bilan Stars'ni arzonroq oling.", color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/20' },
  { id: 2, emoji: '👑', title: 'Premium 6 oy — 15% chegirma', body: "Cheklangan vaqt! Bugungacha Premium'da katta chegirma.", color: 'from-blue-500/20 to-indigo-500/10', border: 'border-blue-500/20' },
  { id: 3, emoji: '🎁', title: 'Do\'stingni taklif et', body: 'Har bir referal uchun 25 ⭐ bonus yechib bering.', color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/20' },
  { id: 4, emoji: '🚀', title: 'Tez yetkazib berish kafolati', body: "Barcha buyurtmalar 5 daqiqa ichida bajariladi.", color: 'from-purple-500/20 to-pink-500/10', border: 'border-purple-500/20' },
]

export default function NewsSlider() {
  const [idx, setIdx] = useState(0)
  const timer = useRef(null)

  const reset = () => {
    clearInterval(timer.current)
    timer.current = setInterval(() => setIdx(i => (i + 1) % NEWS.length), 3500)
  }

  useEffect(() => {
    reset()
    return () => clearInterval(timer.current)
  }, [])

  const go = (i) => { setIdx(i); reset() }

  const item = NEWS[idx]

  return (
    <div className="relative overflow-hidden rounded-xl3 border border-white/5 shadow-soft">
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transition-all duration-700`} />
      <div className={`absolute inset-0 border rounded-xl3 ${item.border} transition-all duration-700`} />

      <div className="relative flex items-start gap-3.5 px-4 py-4">
        <span className="text-[32px] leading-none mt-0.5">{item.emoji}</span>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-bold text-tg-text leading-snug">{item.title}</p>
          <p className="mt-1 text-[12px] text-tg-subtext leading-relaxed">{item.body}</p>
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-1.5 pb-3">
        {NEWS.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`rounded-full transition-all duration-300 ${
              i === idx ? 'w-5 h-1.5 bg-tg-accent' : 'w-1.5 h-1.5 bg-tg-muted/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
