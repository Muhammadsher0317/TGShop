import { createContext, useContext, useState } from 'react'

const TRANSLATIONS = {
  "O'zbekcha": {
    home:        'Bosh sahifa',
    stars:       'Stars',
    premium:     'Premium',
    wallet:      'Hamyon',
    history:     'Tarix',
    profile:     'Profil',
    buy:         'Sotib olish',
    subscribe:   "Obuna bo'lish",
    confirm:     'Tasdiqlash',
    cancel:      'Bekor qilish',
    balance:     'Balans',
    topup:       "Hisobni to'ldirish",
    greeting:    'Salom! 👋',
    greetingSub: 'Stars va Premium — bir necha soniyada',
    forMe:       "O'zim uchun",
    forFriend:   "Do'stim uchun",
    recipient:   'Kim uchun?',
    promoCode:   'Promokod (ixtiyoriy)',
    apply:       "Qo'llash",
    price:       'Narx',
    popular:     '🔥 Mashhur',
    allPkgs:     'Barchasi',
    featuredStar:'Eng mashhur Stars paketi',
    featuredPrem:'Tavsiya etilgan Premium',
    tasks:       'Topshiriqlar',
    promos:      'Promokodlar',
    language:    'Til',
    payMethod:   "To'lov usuli",
    support:     'Yordam',
    news:        'Yangiliklar kanali',
    offer:       'Ommaviy oferta',
    discounts:   'Chegirmalar',
    admin:       'Admin',
    verified:    "✓ Shaxsiy ma'lumotlar tasdiqlangan",
    notVerified: "Shaxsiy ma'lumotlar tasdiqlanmagan",
  },
  'Русский': {
    home:        'Главная',
    stars:       'Звёзды',
    premium:     'Премиум',
    wallet:      'Кошелёк',
    history:     'История',
    profile:     'Профиль',
    buy:         'Купить',
    subscribe:   'Подписаться',
    confirm:     'Подтвердить',
    cancel:      'Отмена',
    balance:     'Баланс',
    topup:       'Пополнить счёт',
    greeting:    'Привет! 👋',
    greetingSub: 'Stars и Premium — за несколько секунд',
    forMe:       'Для себя',
    forFriend:   'Для друга',
    recipient:   'Для кого?',
    promoCode:   'Промокод (необязательно)',
    apply:       'Применить',
    price:       'Цена',
    popular:     '🔥 Популярное',
    allPkgs:     'Все',
    featuredStar:'Самый популярный пакет Stars',
    featuredPrem:'Рекомендуемый Premium',
    tasks:       'Задания',
    promos:      'Промокоды',
    language:    'Язык',
    payMethod:   'Способ оплаты',
    support:     'Поддержка',
    news:        'Канал новостей',
    offer:       'Публичная оферта',
    discounts:   'Скидки',
    admin:       'Админ',
    verified:    '✓ Личные данные подтверждены',
    notVerified: 'Личные данные не подтверждены',
  },
  'English': {
    home:        'Home',
    stars:       'Stars',
    premium:     'Premium',
    wallet:      'Wallet',
    history:     'History',
    profile:     'Profile',
    buy:         'Buy',
    subscribe:   'Subscribe',
    confirm:     'Confirm',
    cancel:      'Cancel',
    balance:     'Balance',
    topup:       'Top up',
    greeting:    'Hello! 👋',
    greetingSub: 'Stars & Premium — in seconds',
    forMe:       'For myself',
    forFriend:   'For a friend',
    recipient:   'For whom?',
    promoCode:   'Promo code (optional)',
    apply:       'Apply',
    price:       'Price',
    popular:     '🔥 Popular',
    allPkgs:     'All',
    featuredStar:'Most popular Stars package',
    featuredPrem:'Recommended Premium',
    tasks:       'Tasks',
    promos:      'Promo codes',
    language:    'Language',
    payMethod:   'Payment method',
    support:     'Support',
    news:        'News channel',
    offer:       'Public offer',
    discounts:   'Discounts',
    admin:       'Admin',
    verified:    '✓ Identity verified',
    notVerified: 'Identity not verified',
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const saved = localStorage.getItem('tez_lang') || "O'zbekcha"
  const [lang, setLang] = useState(saved)

  const changeLang = (l) => {
    setLang(l)
    localStorage.setItem('tez_lang', l)
  }

  const t = TRANSLATIONS[lang] ?? TRANSLATIONS["O'zbekcha"]

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
