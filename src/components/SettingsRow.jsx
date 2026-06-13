import { ChevronRightIcon } from './Icons'

/**
 * Single row used inside profile settings groups.
 * Renders an icon badge, a label, an optional value (accent color),
 * and a trailing chevron.
 */
export default function SettingsRow({ icon, iconBg, label, value, onClick }) {
  return (
    <button
      onClick={onClick}
      className="tap-scale flex w-full items-center gap-3 px-4 py-3.5 text-left"
    >
      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconBg}`}>
        {icon}
      </div>

      <span className="flex-1 text-[15px] font-medium text-tg-text">{label}</span>

      {value && <span className="text-[14px] text-tg-accent">{value}</span>}

      <ChevronRightIcon className="h-5 w-5 text-tg-muted" />
    </button>
  )
}
