import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'

/* Faylni base64 ga o'giradi — mobil kameradan qaytganda state yo'qolmasin */
function toBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.readAsDataURL(file)
  })
}

/* ─── Constants ─── */
const DOC_TYPES = [
  { id: 'passport', label: 'Pasport', emoji: '🛂', sides: ['front'] },
  { id: 'idcard',   label: 'ID karta', emoji: '🪪', sides: ['front', 'back'] },
  { id: 'license',  label: "Haydovchilik\nguvohnomasi", emoji: '🚗', sides: ['front', 'back'] },
]

const LIVENESS_ACTIONS = [
  { id: 'left',     label: 'Chapga qarang',  emoji: '👈' },
  { id: 'right',    label: 'O\'ngga qarang', emoji: '👉' },
  { id: 'up',       label: 'Tepaga qarang',  emoji: '👆' },
  { id: 'down',     label: 'Pastga qarang',  emoji: '👇' },
  { id: 'center',   label: 'To\'g\'ri qarang', emoji: '👁️' },
]

const MOCK_OCR = {
  passport: { firstName: 'Muhammadsher', lastName: 'Inomjonov', docNumber: 'AA3456789', birthDate: '2003-03-17', expiry: '2033-03-17' },
  idcard:   { firstName: 'Muhammadsher', lastName: 'Inomjonov', docNumber: 'ID7654321',  birthDate: '2003-03-17', expiry: '2030-01-01' },
  license:  { firstName: 'Muhammadsher', lastName: 'Inomjonov', docNumber: 'D-12345678', birthDate: '2003-03-17', expiry: '2028-06-15' },
}

/* ─── StepBar ─── */
const STEP_LABELS = ['Hujjat', 'Rasm', 'Liveness', 'Natija']
function StepBar({ current }) {
  return (
    <div className="flex items-center gap-2 px-4 pt-4 pb-2">
      {STEP_LABELS.map((label, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div className={`h-1.5 w-full rounded-full transition-colors duration-300 ${i <= current ? 'bg-tg-accent' : 'bg-tg-card2'}`} />
          <span className={`text-[10px] font-medium ${i === current ? 'text-tg-accent' : i < current ? 'text-tg-green' : 'text-tg-muted'}`}>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── Step 0: Hujjat turini tanlash ─── */
function DocTypeStep({ onNext }) {
  const [selected, setSelected] = useState(null)
  return (
    <div className="space-y-3 px-4 py-4">
      <div className="rounded-xl2 bg-tg-card p-4 shadow-soft">
        <p className="text-[15px] font-semibold text-tg-text mb-1">Hujjat turini tanlang</p>
        <p className="text-[12px] text-tg-subtext mb-4">Keyin rasmini yuklaysiz</p>
        <div className="space-y-2.5">
          {DOC_TYPES.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setSelected(doc.id)}
              className={`tap-scale flex w-full items-center gap-3 rounded-xl p-3.5 border-2 transition-colors ${
                selected === doc.id
                  ? 'border-tg-accent bg-tg-accent/10'
                  : 'border-transparent bg-tg-card2'
              }`}
            >
              <span className="text-[28px] leading-none">{doc.emoji}</span>
              <span className="flex-1 text-left text-[14px] font-medium text-tg-text whitespace-pre-line">{doc.label}</span>
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selected === doc.id ? 'border-tg-accent bg-tg-accent' : 'border-tg-muted'}`}>
                {selected === doc.id && <div className="h-2 w-2 rounded-full bg-white" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl2 bg-tg-card/60 px-4 py-3 text-[12px] text-tg-subtext flex gap-2">
        <span className="shrink-0">🔒</span>
        <span>Ma'lumotlaringiz xavfsiz saqlanadi va uchinchi shaxslarga berilmaydi.</span>
      </div>

      <button
        onClick={() => selected && onNext(DOC_TYPES.find(d => d.id === selected))}
        disabled={!selected}
        className="tap-scale w-full rounded-xl2 bg-tg-accent py-3.5 text-[15px] font-semibold text-white shadow-card disabled:opacity-40"
      >
        Davom etish
      </button>
    </div>
  )
}

/* ─── Photo upload card ─── */
function PhotoUpload({ label, hint, image, onChange }) {
  const ref = useRef(null)
  return (
    <div>
      <p className="mb-1.5 text-[12px] font-medium text-tg-subtext">{label}</p>
      <button
        onClick={() => ref.current.click()}
        className="tap-scale relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-tg-card2 border-2 border-dashed border-tg-divider"
      >
        {image ? (
          <>
            <img src={image} alt={label} className="h-full w-full object-cover" />
            <div className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-white">O'zgartirish</div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-tg-muted">
            <span className="text-[36px]">{hint}</span>
            <p className="text-[12px] font-medium text-tg-text">{label} rasmini yuklang</p>
            <p className="text-[10px]">JPG, PNG, HEIC</p>
          </div>
        )}
      </button>
      <input ref={ref} type="file" accept="image/*" capture="environment" className="hidden" onChange={async e => { const f = e.target.files[0]; if (f) onChange(await toBase64(f)) }} />
    </div>
  )
}

/* ─── Step 1: Hujjat rasmlari + OCR ─── */
function DocPhotosStep({ docType, onNext, onBack }) {
  const needsBack = docType.sides.includes('back')
  const [front, setFront] = useState(null)
  const [back, setBack]   = useState(null)
  const [scanning, setScanning] = useState(false)
  const [ocrData, setOcrData]   = useState(null)
  const [ocrError, setOcrError] = useState(false)
  const [errors, setErrors]     = useState({})

  const allUploaded = front && (!needsBack || back)

  useEffect(() => {
    if (!allUploaded || ocrData || scanning) return
    setScanning(true)
    setOcrError(false)
    const t = setTimeout(() => {
      setScanning(false)
      const mock = MOCK_OCR[docType.id]
      // Haqiqiy loyihada: backend /api/kyc/scan-document dan keladi
      // Agar backend xatolik qaytarsa yoki rasm sifatsiz bo'lsa — ocrError = true
      if (mock) {
        setOcrData({ ...mock })
      } else {
        setOcrError(true)
      }
    }, 2200)
    return () => clearTimeout(t)
  }, [allUploaded])

  const set = k => e => setOcrData(d => ({ ...d, [k]: e.target.value }))

  const validate = () => {
    if (!front) return { front: 'Old tomonni yuklang' }
    if (needsBack && !back) return { back: 'Orqa tomonni yuklang' }
    const e = {}
    if (!ocrData?.firstName?.trim()) e.firstName = 'Kiritilmagan'
    if (!ocrData?.lastName?.trim())  e.lastName  = 'Kiritilmagan'
    if (!ocrData?.docNumber?.trim()) e.docNumber  = 'Kiritilmagan'
    if (!ocrData?.birthDate)         e.birthDate  = 'Kiritilmagan'
    if (!ocrData?.expiry)            e.expiry     = 'Kiritilmagan'
    return e
  }

  const handleNext = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onNext({ front, back, ocrData, faceImage: front })
  }

  const inp = (label, key, props = {}) => (
    <div>
      <label className="mb-1 block text-[10px] font-medium text-tg-subtext">{label}</label>
      <input
        value={ocrData?.[key] ?? ''}
        onChange={set(key)}
        disabled={!ocrData || scanning}
        className={`w-full rounded-xl bg-tg-bg px-3 py-2.5 text-[13px] text-tg-text outline-none focus:ring-2 focus:ring-tg-accent disabled:opacity-40 ${errors[key] ? 'ring-2 ring-red-500' : ''}`}
        {...props}
      />
      {errors[key] && <p className="mt-0.5 text-[10px] text-red-400">{errors[key]}</p>}
    </div>
  )

  return (
    <div className="space-y-3 px-4 py-4">
      <div className="rounded-xl2 bg-tg-card p-4 shadow-soft space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[22px]">{docType.emoji}</span>
          <div>
            <p className="text-[14px] font-semibold text-tg-text">{docType.label.replace('\n', ' ')}</p>
            <p className="text-[11px] text-tg-subtext">{needsBack ? 'Old va orqa tomonini yuklang' : 'Old tomonini yuklang'}</p>
          </div>
        </div>

        <PhotoUpload label="Old tomoni" hint="🖼️" image={front} onChange={img => { setFront(img); setOcrData(null) }} />
        {errors.front && <p className="text-[11px] text-red-400">{errors.front}</p>}

        {needsBack && (
          <>
            <PhotoUpload label="Orqa tomoni" hint="🖼️" image={back} onChange={img => { setBack(img) }} />
            {errors.back && <p className="text-[11px] text-red-400">{errors.back}</p>}
          </>
        )}
      </div>

      {/* OCR xatolik */}
      {ocrError && !scanning && (
        <div className="rounded-xl2 bg-red-500/10 border border-red-500/25 p-4">
          <div className="flex items-start gap-3">
            <span className="text-[24px]">⚠️</span>
            <div>
              <p className="text-[14px] font-semibold text-red-400">Ma'lumotlar o'qib bo'lmadi</p>
              <p className="mt-1 text-[12px] text-tg-subtext leading-relaxed">
                Rasm sifati past yoki hujjat aniq ko'rinmayapti. Qaytadan ravshanroq rasm oling.
              </p>
              <button
                onClick={() => { setFront(null); setBack(null); setOcrData(null); setOcrError(false) }}
                className="tap-scale mt-2.5 rounded-xl bg-red-500/20 px-3 py-1.5 text-[12px] font-semibold text-red-400"
              >
                Qayta yuklash
              </button>
            </div>
          </div>
        </div>
      )}

      {(scanning || ocrData) && (
        <div className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <div className="flex items-center gap-2 mb-3">
            <p className="text-[14px] font-semibold text-tg-text">
              {scanning ? "Ma'lumotlar o'qilmoqda..." : "O'qilgan ma'lumotlar"}
            </p>
            {!scanning && <span className="rounded-full bg-tg-green/15 px-2 py-0.5 text-[10px] font-semibold text-tg-green">✓ Topildi</span>}
            {scanning && <div className="h-4 w-4 animate-spin rounded-full border-2 border-tg-card2 border-t-tg-accent" />}
          </div>
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {inp('Ism', 'firstName', { placeholder: '—' })}
              {inp('Familiya', 'lastName', { placeholder: '—' })}
            </div>
            {inp('Hujjat raqami', 'docNumber', { placeholder: '—', style: { letterSpacing: '0.06em', textTransform: 'uppercase' }, onChange: e => setOcrData(d => ({ ...d, docNumber: e.target.value.toUpperCase() })) })}
            <div className="grid grid-cols-2 gap-2.5">
              {inp("Tug'ilgan sana", 'birthDate', { type: 'date' })}
              {inp('Amal qilish muddati', 'expiry', { type: 'date' })}
            </div>
          </div>
          {!scanning && <p className="mt-2.5 text-[10px] text-tg-subtext">✏️ Noto'g'ri bo'lsa tahrirlashingiz mumkin</p>}
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onBack} className="tap-scale flex-1 rounded-xl2 bg-tg-card2 py-3.5 text-[15px] font-semibold text-tg-text">Orqaga</button>
        <button onClick={handleNext} disabled={scanning || !allUploaded} className="tap-scale flex-[2] rounded-xl2 bg-tg-accent py-3.5 text-[15px] font-semibold text-white disabled:opacity-40">Davom etish</button>
      </div>
    </div>
  )
}

/* Brauzer turini aniqlash */
function getBrowser() {
  const ua = navigator.userAgent
  if (/SamsungBrowser/i.test(ua)) return 'samsung'
  if (/Chrome/i.test(ua) && /Android/i.test(ua)) return 'chrome-android'
  if (/Chrome/i.test(ua)) return 'chrome'
  if (/Safari/i.test(ua) && /iPhone|iPad/i.test(ua)) return 'safari-ios'
  if (/Firefox/i.test(ua)) return 'firefox'
  return 'other'
}

const CAM_HELP = {
  'chrome':         { icon: '🌐', steps: ['Manzil satri yonidagi 🔒 belgisini bosing', '"Kamera" → "Ruxsat" ni tanlang', 'Sahifani yangilang'] },
  'chrome-android': { icon: '🌐', steps: ['Ekran yuqorisidagi qulf belgisini bosing', '"Ruxsatlar" → "Kamera" → "Ruxsat" ni tanlang', 'Sahifani yangilang'] },
  'safari-ios':     { icon: '🧭', steps: ['Telefon Sozlamalari → Safari ga o\'ting', '"Kamera" → "Ruxsat" ni tanlang', 'Sahifaga qayting va yangilang'] },
  'samsung':        { icon: '🌐', steps: ['Manzil satridagi ⋮ menyusini bosing', '"Sayt sozlamalari" → "Kamera" → "Ruxsat"', 'Sahifani yangilang'] },
  'firefox':        { icon: '🦊', steps: ['Manzil satridagi qulf belgisini bosing', '"Ruxsatlar" → "Kamera" → "Ruxsat" ni tanlang', 'Sahifani yangilang'] },
  'other':          { icon: '📱', steps: ['Brauzer sozlamalarini oching', 'Bu sayt uchun kamera ruxsatini bering', 'Sahifani yangilang'] },
}

/* ─── Step 2: Liveness check (jonli kamera) ─── */
function LivenessStep({ docFaceImage, onNext, onBack }) {
  const [phase, setPhase]         = useState('intro')
  const [actions, setActions]     = useState([])
  const [actionIdx, setActionIdx] = useState(0)
  const [countdown, setCountdown] = useState(3)
  const [camStatus, setCamStatus] = useState('unknown') // unknown | denied | error
  const videoRef  = useRef(null)
  const streamRef = useRef(null)
  const canvasRef = useRef(null)

  /* Sahifa ochilganda permission holatini tekshir — granted bo'lsa avtomatik boshlash */
  useEffect(() => {
    if (!navigator.permissions) return
    navigator.permissions.query({ name: 'camera' }).then(result => {
      if (result.state === 'granted') {
        fetchActions()
      }
      result.onchange = () => {
        if (result.state === 'granted') fetchActions()
      }
    }).catch(() => {})
  }, []) // eslint-disable-line

  /* Kamerani o'chirish */
  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
  }, [])

  /* Backend dan random ko'rsatmalar olish + stream olish */
  const fetchActions = useCallback(async () => {
    setCamStatus('unknown')
    setPhase('loading')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })
      streamRef.current = stream
      const shuffled = [...LIVENESS_ACTIONS].sort(() => Math.random() - 0.5).slice(0, 3)
      setActions(shuffled)
      setActionIdx(0)
      setCountdown(3)
      setPhase('action')
    } catch (err) {
      setPhase('intro')
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        /* Doimiy bloklangan yoki yo'qmi tekshir */
        if (navigator.permissions) {
          const result = await navigator.permissions.query({ name: 'camera' }).catch(() => null)
          if (result?.state === 'denied') {
            setCamStatus('denied') // doimiy bloklangan — ko'rsatma chiqar
          } else {
            setCamStatus('prompt') // foydalanuvchi rad etdi — qayta so'rash mumkin
          }
        } else {
          setCamStatus('denied')
        }
      } else {
        setCamStatus('error')
      }
    }
  }, [])

  /* phase 'action' ga o'tganda video elementga stream ulash */
  useEffect(() => {
    if (phase !== 'action') return
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch(() => {})
    }
  }, [phase])

  const framesRef = useRef({}) // { left: base64, right: base64, ... }

  /* Joriy action uchun frame ol */
  const captureFrame = useCallback((actionId) => {
    const video  = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return null
    canvas.width  = video.videoWidth  || 640
    canvas.height = video.videoHeight || 480
    canvas.getContext('2d').drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    if (actionId) framesRef.current[actionId] = dataUrl
    return dataUrl
  }, [])

  /* Countdown per action — har action oxirida frame olinadi */
  useEffect(() => {
    if (phase !== 'action') return
    if (countdown <= 0) {
      // Joriy action uchun frame saqla
      const cur = actions[actionIdx]
      captureFrame(cur?.id)

      if (actionIdx + 1 < actions.length) {
        setActionIdx(i => i + 1)
        setCountdown(3)
      } else {
        // Hammasi tugadi — oxirgi selfie + barcha framelar
        const selfieFrame = captureFrame('selfie')
        stopCamera()
        onNext({
          selfie: selfieFrame,
          frames: { ...framesRef.current },
          // Backend shunga qarab har frameda yuz yo'nalishini tekshiradi
        })
      }
      return
    }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, countdown, actionIdx, actions.length, captureFrame, stopCamera, onNext, actions])

  /* Komponent unmount bo'lganda kamerani o'chir */
  useEffect(() => () => stopCamera(), [stopCamera])

  if (phase === 'intro') {
    const browser = getBrowser()
    const help = CAM_HELP[browser] || CAM_HELP['other']
    return (
      <div className="space-y-3 px-4 py-4">
        <div className="rounded-xl2 bg-tg-card p-5 shadow-soft text-center">
          <span className="text-[56px]">🧑‍💻</span>
          <p className="mt-3 text-[16px] font-bold text-tg-text">Liveness tekshiruvi</p>
          <p className="mt-2 text-[13px] text-tg-subtext leading-relaxed">
            Kamera ochiladi va ekrandagi ko'rsatmalarga qarab harakat qiling.<br/>
            Bu siz haqiqiy inson ekanligingizni tasdiqlaydi.
          </p>
          <ul className="mt-4 space-y-2 text-left">
            {["Yuzingiz aniq ko'rinsin", "Yorug' joyda bo'ling", "Ko'zoynak taqmang"].map(t => (
              <li key={t} className="flex items-center gap-2 text-[12px] text-tg-subtext">
                <span className="text-tg-green">✓</span>{t}
              </li>
            ))}
          </ul>
        </div>

        {/* Doimiy bloklangan — brauzerda qayerdan yoqishni ko'rsat */}
        {camStatus === 'denied' && (
          <div className="rounded-xl2 bg-red-500/10 border border-red-500/30 p-4">
            <p className="text-[13px] font-semibold text-red-400 mb-2">
              {help.icon} Kamera doimiy bloklangan
            </p>
            <p className="text-[12px] text-tg-subtext mb-2">Brauzer sozlamalaridan yoqing:</p>
            <ol className="space-y-1.5">
              {help.steps.map((s, i) => (
                <li key={i} className="flex gap-2 text-[12px] text-tg-subtext">
                  <span className="shrink-0 font-semibold text-tg-accent">{i+1}.</span>{s}
                </li>
              ))}
            </ol>
          </div>
        )}

        {camStatus === 'error' && (
          <div className="rounded-xl2 bg-red-500/10 border border-red-500/30 p-3">
            <p className="text-[12px] text-red-400">Kamera topilmadi yoki boshqa ilova ishlatmoqda.</p>
          </div>
        )}

        {camStatus === 'prompt' && (
          <div className="rounded-xl2 bg-tg-card/60 px-4 py-3 text-[12px] text-tg-subtext flex gap-2">
            <span>ℹ️</span>
            <span>Brauzer kamera ruxsatini so'raydi — "Ruxsat berish" ni bosing.</span>
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={onBack} className="tap-scale flex-1 rounded-xl2 bg-tg-card2 py-3.5 text-[15px] font-semibold text-tg-text">Orqaga</button>
          <button onClick={fetchActions} className="tap-scale flex-[2] rounded-xl2 bg-tg-accent py-3.5 text-[15px] font-semibold text-white">
            {camStatus === 'prompt' ? 'Qayta urinish' : camStatus === 'denied' ? 'Yoqib qayta urinish' : 'Kamerani yoqish'}
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-20 gap-4">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-ping rounded-full bg-tg-accent/30" />
          <div className="absolute inset-2 animate-spin rounded-full border-2 border-tg-card2 border-t-tg-accent" />
        </div>
        <p className="text-[14px] font-medium text-tg-text">Kamera yoqilmoqda</p>
        <p className="text-[12px] text-tg-subtext">Ko'rsatmalar tayyorlanmoqda...</p>
      </div>
    )
  }

  if (phase === 'action') {
    const cur = actions[actionIdx]
    const progress = (3 - countdown) / 3

    /* Yo'nalish uchun SVG o'q */
    const Arrow = ({ dir }) => {
      const arrows = {
        left:   <path d="M20 12L8 12M8 12L14 6M8 12L14 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>,
        right:  <path d="M4 12L16 12M16 12L10 6M16 12L10 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>,
        up:     <path d="M12 20L12 4M12 4L6 10M12 4L18 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>,
        down:   <path d="M12 4L12 20M12 20L6 14M12 20L18 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>,
        center: <circle cx="12" cy="12" r="4" fill="white"/>,
      }
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full drop-shadow-lg">
          {arrows[dir]}
        </svg>
      )
    }

    /* To'rtta burchakdagi animatsiyali corner bracket */
    const corners = [
      { pos: 'top-0 left-0',     border: 'border-t-4 border-l-4', radius: 'rounded-tl-2xl' },
      { pos: 'top-0 right-0',    border: 'border-t-4 border-r-4', radius: 'rounded-tr-2xl' },
      { pos: 'bottom-0 left-0',  border: 'border-b-4 border-l-4', radius: 'rounded-bl-2xl' },
      { pos: 'bottom-0 right-0', border: 'border-b-4 border-r-4', radius: 'rounded-br-2xl' },
    ]

    return (
      <div className="flex flex-col items-center gap-3 pb-6">

        {/* Step badges */}
        <div className="flex items-center gap-2 pt-3 px-4">
          {actions.map((a, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] transition-all duration-300 ${
                i < actionIdx  ? 'bg-tg-green text-white scale-90' :
                i === actionIdx ? 'bg-tg-accent text-white scale-110 shadow-[0_0_12px_rgba(59,130,246,0.5)]' :
                                  'bg-tg-card2 text-tg-muted'
              }`}>
                {i < actionIdx ? '✓' : i + 1}
              </div>
              {i < actions.length - 1 && (
                <div className={`h-0.5 w-8 rounded-full transition-colors duration-500 ${i < actionIdx ? 'bg-tg-green' : 'bg-tg-card2'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Kamera + yuz oval */}
        <div className="relative w-full bg-black" style={{ aspectRatio: '3/4' }}>
          <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover scale-x-[-1]" />

          {/* Qoraytirilgan fon — oval teshik bilan */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="xMidYMid slice">
            <defs>
              <mask id="ovalMask">
                <rect width="100%" height="100%" fill="white"/>
                <ellipse cx="50%" cy="42%" rx="31%" ry="37%" fill="black"/>
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="rgba(0,0,0,0.55)" mask="url(#ovalMask)"/>
          </svg>

          {/* Oval border — pulsating */}
          <div className="absolute inset-0 flex items-start justify-center pointer-events-none" style={{ paddingTop: '5%' }}>
            <div
              className="rounded-full transition-all duration-700"
              style={{
                width: '62%', height: '74%',
                border: `3px solid rgba(59,130,246,${0.6 + progress * 0.4})`,
                boxShadow: `0 0 ${12 + progress * 20}px rgba(59,130,246,${0.3 + progress * 0.4})`,
              }}
            />
          </div>

          {/* Burchak corner'lar */}
          <div className="absolute inset-0 flex items-start justify-center pointer-events-none" style={{ paddingTop: '5%' }}>
            <div className="relative" style={{ width: '62%', height: '74%' }}>
              {corners.map((c, i) => (
                <div key={i} className={`absolute ${c.pos} h-8 w-8 border-tg-accent ${c.border} ${c.radius}`} />
              ))}
            </div>
          </div>

          {/* Yo'nalish o'qi — oval ichida float qiladi */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="h-14 w-14 animate-bounce"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(59,130,246,0.8))',
                transform: `translate(${
                  cur.id === 'left' ? '-60px' : cur.id === 'right' ? '60px' : '0'
                }, ${
                  cur.id === 'up' ? '-70px' : cur.id === 'down' ? '70px' : cur.id === 'center' ? '0' : '-10px'
                })`,
                transition: 'transform 0.4s ease',
              }}
            >
              <Arrow dir={cur.id} />
            </div>
          </div>

          {/* Pastki instruction bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pt-8 pb-5 flex flex-col items-center gap-1">
            <p className="text-[20px] font-bold text-white tracking-wide drop-shadow-lg">{cur.label}</p>
            <p className="text-[11px] text-white/60">{actionIdx + 1} / {actions.length} ko'rsatma</p>
          </div>

          {/* Countdown arc — yuqori o'rtada */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2">
            <svg width="52" height="52" viewBox="0 0 52 52" className="-rotate-90">
              <circle cx="26" cy="26" r="22" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.15)" strokeWidth="3"/>
              <circle cx="26" cy="26" r="22" fill="none" stroke="#3B82F6" strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 22}`}
                strokeDashoffset={`${2 * Math.PI * 22 * (countdown / 3)}`}
                style={{ transition: 'stroke-dashoffset 0.9s linear' }}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[16px] font-bold text-white">{countdown}</span>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    )
  }

  return null
}

/* ─── Step 3: Natija ─── */
function ResultStep({ docImage, selfieImage, onRetry, onClearSession }) {
  const navigate = useNavigate()
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const t = setTimeout(() => setStatus('success'), 3500)
    return () => clearTimeout(t)
  }, [])

  if (status === 'checking') {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center gap-5">
        <div className="flex gap-4">
          <div className="h-24 w-24 rounded-2xl overflow-hidden bg-tg-card2">
            {docImage && <img src={docImage} alt="doc" className="h-full w-full object-cover" />}
          </div>
          <div className="flex items-center text-tg-muted text-2xl">↔</div>
          <div className="h-24 w-24 rounded-2xl overflow-hidden bg-tg-card2">
            {selfieImage && <img src={selfieImage} alt="selfie" className="h-full w-full object-cover" />}
          </div>
        </div>
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-tg-card2 border-t-tg-accent" />
        <div>
          <p className="text-[16px] font-semibold text-tg-text">Yuzlar solishtirilmoqda</p>
          <p className="mt-1 text-[12px] text-tg-subtext">AI tahlil qilmoqda, biroz kuting...</p>
        </div>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
        <div className="flex gap-3 items-center mb-6">
          <div className="h-20 w-20 rounded-2xl overflow-hidden bg-tg-card2">
            {docImage && <img src={docImage} alt="doc" className="h-full w-full object-cover" />}
          </div>
          <span className="text-tg-green text-3xl font-bold">✓</span>
          <div className="h-20 w-20 rounded-2xl overflow-hidden bg-tg-card2">
            {selfieImage && <img src={selfieImage} alt="selfie" className="h-full w-full object-cover" />}
          </div>
        </div>
        <div className="text-[56px] mb-3">✅</div>
        <h2 className="text-[20px] font-bold text-tg-text">Tasdiqlandi!</h2>
        <p className="mt-2 text-[13px] text-tg-subtext leading-relaxed">
          Yuzingiz hujjat bilan mos keldi.<br />
          Hisobingiz <span className="font-semibold text-tg-green">tasdiqlanган</span>.
        </p>
        <button onClick={() => { onClearSession?.(); navigate('/') }} className="tap-scale mt-8 w-full rounded-xl2 bg-tg-accent py-3.5 text-[15px] font-semibold text-white shadow-card">
          Bosh sahifaga
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="text-[56px] mb-3">❌</div>
      <h2 className="text-[20px] font-bold text-tg-text">Mos kelmadi</h2>
      <p className="mt-2 text-[13px] text-tg-subtext">Yuz hujjatdagi rasm bilan mos kelmadi.<br />Qaytadan urinib ko'ring.</p>
      <button onClick={onRetry} className="tap-scale mt-8 w-full rounded-xl2 bg-tg-accent py-3.5 text-[15px] font-semibold text-white">
        Qaytadan urinish
      </button>
    </div>
  )
}

/* sessionStorage orqali state saqlash — sahifa yangilanganda yo'qolmasin */
function usePersist(key, init) {
  const [val, setVal] = useState(() => {
    try { const s = sessionStorage.getItem(key); return s ? JSON.parse(s) : init } catch { return init }
  })
  const set = useCallback((v) => {
    setVal(v)
    try { sessionStorage.setItem(key, JSON.stringify(v)) } catch {}
  }, [key])
  return [val, set]
}

/* ─── Main ─── */
export default function Identification() {
  const [step, setStep]       = usePersist('kyc_step', 0)
  const [docType, setDocType] = usePersist('kyc_docType', null)
  const [docData, setDocData] = usePersist('kyc_docData', null)
  const [selfie, setSelfie]   = usePersist('kyc_selfie', null)

  const clearSession = () => {
    ['kyc_step','kyc_docType','kyc_docData','kyc_selfie'].forEach(k => sessionStorage.removeItem(k))
  }

  return (
    <div className="page-fade">
      <Header title="Shaxsni tasdiqlash" subtitle="KYC verifikatsiya" showBack />
      <StepBar current={step} />

      {step === 0 && (
        <DocTypeStep onNext={doc => { setDocType(doc); setStep(1) }} />
      )}
      {step === 1 && docType && (
        <DocPhotosStep
          docType={docType}
          onNext={data => { setDocData(data); setStep(2) }}
          onBack={() => setStep(0)}
        />
      )}
      {step === 2 && (
        <LivenessStep
          docFaceImage={docData?.front}
          onNext={result => {
            // result = { selfie: base64, frames: { left: base64, right: base64, ... } }
            setSelfie(result)
            setStep(3)
          }}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <ResultStep
          docImage={docData?.front}
          selfieImage={selfie?.selfie ?? selfie}
          onClearSession={clearSession}
          onRetry={() => { clearSession(); setStep(0); setDocType(null); setDocData(null); setSelfie(null) }}
        />
      )}
    </div>
  )
}
