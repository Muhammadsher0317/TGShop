// Lightweight inline SVG icons so the project has zero extra icon dependencies.

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
}

export function HomeIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" />
    </svg>
  )
}

export function StarIcon({ className = '' }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M12 2.5l2.9 6.26 6.6 1.01-4.75 4.62 1.05 7.11L12 17.77 6.2 21.5l1.05-7.11-4.75-4.62 6.6-1.01z" />
    </svg>
  )
}

export function PremiumIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3 2.6 4.7 5.4.8-3.9 3.8.9 5.4L12 15.2 6.9 17.7l.9-5.4-3.9-3.8 5.4-.8z" />
    </svg>
  )
}

export function WalletIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <circle cx="16" cy="14" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function HistoryIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

export function ChevronRightIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

export function ChevronLeftIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 6-6 6 6 6" />
    </svg>
  )
}

export function PlusIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function TagIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.6 12.6 13 20.2a2 2 0 0 1-2.8 0l-6.4-6.4a2 2 0 0 1 0-2.8L11.4 3.4a2 2 0 0 1 1.4-.6H19a2 2 0 0 1 2 2v5.4c0 .5-.2 1-.6 1.4Z" />
      <circle cx="16" cy="8" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CheckCircleIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.2 2.2L15.5 9.5" />
    </svg>
  )
}

export function ClockIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  )
}

export function XCircleIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5" />
    </svg>
  )
}

export function GiftIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="9" width="16" height="11" rx="1.5" />
      <path d="M4 13h16M12 9v11M8.5 9C6 9 6 5.5 8.5 5.5S12 8 12 9M15.5 9C18 9 18 5.5 15.5 5.5S12 8 12 9" />
    </svg>
  )
}

export function ArrowDownIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14m0 0-5-5m5 5 5-5" />
    </svg>
  )
}

export function GlobeIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9Z" />
    </svg>
  )
}

export function CardIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </svg>
  )
}

export function ChatIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-3.6 6.9A8.5 8.5 0 0 1 4 17.5l-3 1 1-3A8.5 8.5 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z" />
    </svg>
  )
}

export function MegaphoneIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a2 2 0 0 0 2 2h1l2.5 4.5V6.5L6 11H5a2 2 0 0 0-2 2Z" />
      <path d="M11 5.5 21 3v18l-10-2.5" />
    </svg>
  )
}

export function DocumentIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  )
}

export function PeopleIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5" />
      <circle cx="17" cy="8" r="2.5" />
      <path d="M16 14.2c2.7.4 4.5 2.2 4.5 4.8" />
    </svg>
  )
}

export function CopyIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  )
}

export function ShareIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.3 10.7 15.7 6.3M8.3 13.3l7.4 4.4" />
    </svg>
  )
}

export function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg {...base} className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}
