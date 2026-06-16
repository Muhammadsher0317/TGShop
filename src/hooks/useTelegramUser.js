/**
 * Telegram Mini App dan foydalanuvchi ma'lumotlarini oladi.
 * Telegram ichida: window.Telegram.WebApp.initDataUnsafe.user to'liq bo'ladi.
 * Brauzerda (dev): fallback ma'lumotlar ishlatiladi.
 */
export function useTelegramUser() {
  const tg = window?.Telegram?.WebApp
  const user = tg?.initDataUnsafe?.user

  // Telegram WebApp ni ishga tushirish
  if (tg && !tg.isExpanded) {
    tg.expand()
    tg.ready()
  }

  if (user) {
    const first = user.first_name ?? ''
    const last  = user.last_name  ?? ''
    const initials = ((first[0] ?? '') + (last[0] ?? '')).toUpperCase() || 'U'

    return {
      id:           user.id,
      username:     user.username    ? `@${user.username}` : null,
      rawUsername:  user.username    ?? '',
      firstName:    first,
      lastName:     last,
      fullName:     [first, last].filter(Boolean).join(' '),
      photoUrl:     user.photo_url   ?? null,
      initials,
      languageCode: user.language_code ?? 'uz',
      isPremium:    user.is_premium  ?? false,
      fromTelegram: true,
    }
  }

  // Dev fallback
  return {
    id:           null,
    username:     '@Inomjonov_0317',
    rawUsername:  'Inomjonov_0317',
    firstName:    'Muhammadsher',
    lastName:     'Inomjonov',
    fullName:     'Muhammadsher Inomjonov',
    photoUrl:     null,
    initials:     'MI',
    languageCode: 'uz',
    isPremium:    false,
    fromTelegram: false,
  }
}
