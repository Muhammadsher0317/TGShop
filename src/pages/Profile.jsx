import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import SettingsRow from "../components/SettingsRow";
import ReferralSheet from "../components/ReferralSheet";
import Toast from "../components/Toast";
import { profileData, languageOptions, paymentMethodOptions } from "../data/profile";
import { useTelegramUser } from "../hooks/useTelegramUser";
import { useLang } from "../context/LanguageContext";
import {
  GlobeIcon, CardIcon, ChatIcon, MegaphoneIcon,
  DocumentIcon, PeopleIcon, GiftIcon,
} from "../components/Icons";

/* ─── Til tanlash sheet ─── */
const LANG_FLAGS = { "O'zbekcha": "🇺🇿", "Русский": "🇷🇺", "English": "🇬🇧" }

function LangSheet({ current, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-8 pt-4 shadow-card page-fade">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-tg-card2" />
        <p className="mb-3 text-[17px] font-bold text-tg-text">Tilni tanlang</p>
        <div className="space-y-2">
          {languageOptions.map(lang => (
            <button
              key={lang}
              onClick={() => { onSelect(lang); onClose() }}
              className={`tap-scale flex w-full items-center gap-3 rounded-xl2 p-3.5 transition-colors ${
                current === lang ? 'bg-tg-accent/15 ring-1 ring-tg-accent/40' : 'bg-tg-card2'
              }`}
            >
              <span className="text-[24px]">{LANG_FLAGS[lang]}</span>
              <span className="flex-1 text-left text-[15px] font-semibold text-tg-text">{lang}</span>
              {current === lang && <span className="text-tg-accent text-[18px]">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── To'lov usuli sheet ─── */
const PAY_META = {
  Payme:   { color: 'from-[#00AAFF] to-[#0077CC]', logo: '💳', desc: "O'zbek kartalar" },
  Click:   { color: 'from-[#FF6B00] to-[#CC4400]', logo: '⚡', desc: 'Tezkor to\'lov' },
  Uzcard:  { color: 'from-[#1DB954] to-[#0A8A3A]', logo: '🏦', desc: 'Milliy karta' },
}

function PaySheet({ current, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-8 pt-4 shadow-card page-fade">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-tg-card2" />
        <p className="mb-1 text-[17px] font-bold text-tg-text">To'lov usulini tanlang</p>
        <p className="mb-4 text-[12px] text-tg-subtext">Sevimli to'lov tizimingizni tanlang</p>
        <div className="space-y-2.5">
          {paymentMethodOptions.map(method => {
            const meta = PAY_META[method] ?? { color: 'from-tg-accent to-tg-accentDark', logo: '💳', desc: '' }
            const isActive = current === method
            return (
              <button
                key={method}
                onClick={() => { onSelect(method); onClose() }}
                className={`tap-scale flex w-full items-center gap-4 rounded-xl2 p-4 transition-all ${
                  isActive ? 'ring-2 ring-tg-accent/60 bg-tg-card2' : 'bg-tg-card2'
                }`}
              >
                {/* Logo circle */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.color} text-[22px] shadow-sm`}>
                  {meta.logo}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[15px] font-bold text-tg-text">{method}</p>
                  <p className="text-[12px] text-tg-subtext">{meta.desc}</p>
                </div>
                <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  isActive ? 'border-tg-accent bg-tg-accent' : 'border-tg-muted'
                }`}>
                  {isActive && <div className="h-2.5 w-2.5 rounded-full bg-white" />}
                </div>
              </button>
            )
          })}
        </div>
        <p className="mt-4 text-center text-[11px] text-tg-subtext">To'lov usuli xarid paytida ishlatiladi</p>
      </div>
    </div>
  )
}

export default function Profile() {
  const navigate = useNavigate();
  const tgUser = useTelegramUser();
  const { lang, changeLang, t } = useLang();
  const [paymentMethod, setPaymentMethod] = useState(profileData.paymentMethod);
  const [sheet, setSheet] = useState(null); // 'language' | 'payment' | 'referral'
  const [toast, setToast] = useState(null);

  const openChannel = (username) => {
    window.open(`https://t.me/${username.replace("@", "")}`, "_blank");
  };

  const payMeta = PAY_META[paymentMethod]

  return (
    <div className="page-fade">
      <Header title={t.profile} showBack />

      <div className="px-4 py-4">
        {/* Avatar + name */}
        <div className="flex flex-col items-center pt-2 pb-6 text-center">
          <div className="relative">
            {tgUser.photoUrl ? (
              <img
                src={tgUser.photoUrl}
                alt={tgUser.fullName}
                className="h-24 w-24 rounded-full object-cover shadow-card ring-2 ring-tg-accent/30"
              />
            ) : (
              <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-tg-accent to-tg-accentDark text-[32px] font-bold text-white shadow-card">
                {tgUser.initials}
              </div>
            )}
            {tgUser.isPremium && (
              <span className="absolute -bottom-1 -right-1 text-[20px]">👑</span>
            )}
          </div>

          <h2 className="mt-3 text-[19px] font-bold text-tg-text">{tgUser.fullName}</h2>
          {tgUser.username && (
            <p className="mt-0.5 text-[13px] text-tg-subtext">{tgUser.username}</p>
          )}

          {profileData.identificationStatus === "verified" ? (
            <p className="mt-2 text-[13px] text-tg-green font-medium">{t.verified}</p>
          ) : (
            <button
              onClick={() => navigate("/identification")}
              className="tap-scale mt-2 flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-[12px] font-medium text-red-400"
            >
              <span>⚠️</span>
              <span>{t.notVerified}</span>
              <span className="text-[11px]">→</span>
            </button>
          )}
        </div>

        {/* Group 1 */}
        <div className="divide-y divide-tg-divider overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<GlobeIcon className="h-5 w-5 text-white" />}
            iconBg="bg-purple-500"
            label={t.language}
            value={<span>{LANG_FLAGS[lang]} {lang}</span>}
            onClick={() => setSheet("language")}
          />
          <SettingsRow
            icon={<span className="text-[16px]">{payMeta?.logo ?? '💳'}</span>}
            iconBg={`bg-gradient-to-br ${payMeta?.color ?? 'from-tg-accent to-tg-accentDark'}`}
            label={t.payMethod}
            value={paymentMethod}
            onClick={() => setSheet("payment")}
          />
          <SettingsRow
            icon={<ChatIcon className="h-5 w-5 text-white" />}
            iconBg="bg-orange-500"
            label={t.support}
            value={profileData.supportChannel}
            onClick={() => openChannel(profileData.supportChannel)}
          />
          <SettingsRow
            icon={<MegaphoneIcon className="h-5 w-5 text-white" />}
            iconBg="bg-yellow-500"
            label={t.news}
            value={profileData.newsChannel}
            onClick={() => openChannel(profileData.newsChannel)}
          />
        </div>

        {/* Group 2 */}
        <div className="mt-4 overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<DocumentIcon className="h-5 w-5 text-white" />}
            iconBg="bg-emerald-500"
            label={t.offer}
            onClick={() => setToast({ message: "Ommaviy oferta tez kunda qo'shiladi", variant: "success" })}
          />
        </div>

        {/* Group 3 */}
        <div className="mt-4 divide-y divide-tg-divider overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<GiftIcon className="h-5 w-5 text-white" />}
            iconBg="bg-emerald-500"
            label={t.discounts}
            value="Mavjud promokodlar"
            onClick={() => navigate("/discounts")}
          />
          <SettingsRow
            icon={<PeopleIcon className="h-5 w-5 text-white" />}
            iconBg="bg-sky-500"
            label={t.admin}
            value="Sotib olish sahifasi"
            onClick={() => navigate("/admin")}
          />
        </div>
      </div>

      {sheet === "language" && (
        <LangSheet
          current={lang}
          onSelect={changeLang}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === "payment" && (
        <PaySheet
          current={paymentMethod}
          onSelect={setPaymentMethod}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === "referral" && (
        <ReferralSheet
          referralCode={profileData.referralCode}
          bonusStars={profileData.bonusStars}
          friendsCount={profileData.friendsCount}
          onClose={() => setSheet(null)}
        />
      )}

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}
