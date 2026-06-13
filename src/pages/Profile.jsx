import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import SettingsRow from '../components/SettingsRow'
import OptionSheet from '../components/OptionSheet'
import ReferralSheet from '../components/ReferralSheet'
import Toast from '../components/Toast'
import { profileData, languageOptions, paymentMethodOptions } from '../data/profile'
import {
  GlobeIcon,
  CardIcon,
  ChatIcon,
  MegaphoneIcon,
  DocumentIcon,
  StarIcon,
  PeopleIcon,
  TagIcon,
  GiftIcon,
} from '../components/Icons'

export default function Profile() {
  const navigate = useNavigate()
  const [language, setLanguage] = useState(profileData.language)
  const [paymentMethod, setPaymentMethod] = useState(profileData.paymentMethod)
  const [sheet, setSheet] = useState(null) // 'language' | 'payment' | 'referral' | null
  const [toast, setToast] = useState(null)

  const openChannel = (username) => {
    window.open(`https://t.me/${username.replace('@', '')}`, '_blank')
  }

  return (
    <div className="page-fade">
      <Header title="Profil" showBack />

      <div className="px-4 py-4">
        {/* Avatar + name */}
        <div className="flex flex-col items-center pt-2 pb-6 text-center">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-tg-accent to-tg-accentDark text-[32px] font-bold text-white shadow-card">
            {profileData.initials}
          </div>
          <h2 className="mt-3 text-[19px] font-semibold text-tg-text">{profileData.name}</h2>
          <p className="mt-0.5 text-[14px] text-tg-subtext">{profileData.username}</p>
        </div>

        {/* Group 1: general settings */}
        <div className="divide-y divide-tg-divider overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<GlobeIcon className="h-5 w-5 text-white" />}
            iconBg="bg-purple-500"
            label="Til"
            value={language}
            onClick={() => setSheet('language')}
          />
          <SettingsRow
            icon={<CardIcon className="h-5 w-5 text-white" />}
            iconBg="bg-blue-500"
            label="To'lov usuli"
            value={paymentMethod}
            onClick={() => setSheet('payment')}
          />
          <SettingsRow
            icon={<ChatIcon className="h-5 w-5 text-white" />}
            iconBg="bg-orange-500"
            label="Yordam"
            value={profileData.supportChannel}
            onClick={() => openChannel(profileData.supportChannel)}
          />
          <SettingsRow
            icon={<MegaphoneIcon className="h-5 w-5 text-white" />}
            iconBg="bg-yellow-500"
            label="Yangiliklar kanali"
            value={profileData.newsChannel}
            onClick={() => openChannel(profileData.newsChannel)}
          />
        </div>

        {/* Group 2: public offer */}
        <div className="mt-4 overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<DocumentIcon className="h-5 w-5 text-white" />}
            iconBg="bg-emerald-500"
            label="Ommaviy oferta"
            onClick={() => setToast({ message: "Ommaviy oferta tez kunda qo'shiladi", variant: 'success' })}
          />
        </div>

        {/* Group 3: promo, discounts and admin */}
        <div className="mt-4 divide-y divide-tg-divider overflow-hidden rounded-xl2 bg-tg-card shadow-soft">
          <SettingsRow
            icon={<TagIcon className="h-5 w-5 text-white" />}
            iconBg="bg-amber-500"
            label="Promokod"
            value="Kod kiritish"
            onClick={() => navigate('/promo')}
          />

          <SettingsRow
            icon={<GiftIcon className="h-5 w-5 text-white" />}
            iconBg="bg-emerald-500"
            label="Chegirmalar"
            value="Mavjud promokodlar"
            onClick={() => navigate('/discounts')}
          />

          <SettingsRow
            icon={<PeopleIcon className="h-5 w-5 text-white" />}
            iconBg="bg-sky-500"
            label="Admin"
            value="Sotib olish sahifasi"
            onClick={() => navigate('/admin')}
          />
        </div>
      </div>

      {sheet === 'language' && (
        <OptionSheet
          title="Tilni tanlang"
          options={languageOptions}
          selected={language}
          onSelect={(value) => {
            setLanguage(value)
            setSheet(null)
          }}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === 'payment' && (
        <OptionSheet
          title="To'lov usulini tanlang"
          options={paymentMethodOptions}
          selected={paymentMethod}
          onSelect={(value) => {
            setPaymentMethod(value)
            setSheet(null)
          }}
          onClose={() => setSheet(null)}
        />
      )}

      {sheet === 'referral' && (
        <ReferralSheet
          referralCode={profileData.referralCode}
          bonusStars={profileData.bonusStars}
          friendsCount={profileData.friendsCount}
          onClose={() => setSheet(null)}
        />
      )}

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
