# Tez Star Clone

Telegram Mini App (Web App) interfeysi - Telegram Stars va Premium sotuvchi mini-ilova
ko'rinishida. React + Vite + Tailwind CSS bilan yaratilgan, faqat frontend (mock data),
keyinchalik real backend/bot bilan ulash uchun tayyor struktura.

## Texnologiyalar

- React 19 + Vite
- Tailwind CSS (Telegram dark-blue tema: `#17212B` fon, `#242F3D` kartalar, `#3390EC` asosiy tugma)
- React Router DOM

## Ishga tushirish

```bash
npm install
npm run dev
```

`npm run build` - production build (`dist/` papkasiga chiqadi, Telegram bot
`web_app` URL sifatida shu papkani hosting qilish kerak).

## Sahifalar

- **Bosh sahifa (`/`)** - balans kartasi, tezkor amallar (Stars / Premium), promokod banneri,
  tavsiya etilgan paket/tarif.
- **Stars (`/stars`)** - 50 / 100 / 250 / 500 / 1000 Stars paketlari + promokod orqali chegirma.
- **Premium (`/premium`)** - 1 / 3 / 6 / 12 oylik tariflar, Premium imkoniyatlari ro'yxati.
- **Hamyon (`/wallet`)** - balans, "Hisobni to'ldirish" (UI only), so'nggi tranzaksiyalar.
- **Tarix (`/history`)** - barcha xaridlar, status bo'yicha filtr (muvaffaqiyatli / kutilmoqda / bekor qilingan).

## Promokod (chegirma) tizimi

"Bonus Stars" o'rniga **promokod orqali chegirma** funksiyasi qo'shilgan:

- `src/context/PromoContext.jsx` - qo'llanilgan promokodni global state sifatida saqlaydi.
- `src/data/wallet.js` ichidagi `promoCodes` obyekti - mavjud kodlar ro'yxati (foiz yoki
  qat'iy summa chegirma). Hozircha frontend-only; keyinchalik backend/admin panel orqali
  boshqarish mumkin.
- `PromoCodeCard` komponenti Stars va Premium sahifalarida ko'rsatiladi.

## Tarkib (struktura)

```
src/
  components/   # Header, BottomNav, BalanceCard, ProductCard, PromoCodeCard, ...
  context/       # PromoContext - promokod/chegirma holati
  data/          # mock ma'lumotlar: stars, premium, history, wallet
  pages/         # Home, Stars, Premium, Wallet, History
  utils/         # narx/sana formatlash
  App.jsx
  main.jsx
```

## Backendga ulash

Hozirda barcha ma'lumotlar `src/data/*.js` fayllaridagi mock massivlar.
Real loyihada bu massivlar o'rniga API chaqiruvlari (`fetch`/`axios`) qo'yish,
xarid tasdiqlash (`ConfirmSheet`, `TopUpSheet`) tugmalarini real to'lov/bot API'ga
ulash kifoya. Admin panel (promokodlar, narxlar, foydalanuvchilar) alohida loyiha
sifatida qo'shilishi mo'ljallangan.
