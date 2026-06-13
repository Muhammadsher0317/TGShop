import { CheckCircleIcon } from './Icons'

/**
 * Bottom sheet for picking one option from a list
 * (used for language and payment method selection).
 */
export default function OptionSheet({ title, options, selected, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/55" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-xl3 bg-tg-card px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4 shadow-card page-fade">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-tg-card2" />

        <h2 className="text-[18px] font-semibold text-tg-text">{title}</h2>

        <div className="mt-3 divide-y divide-tg-divider">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => onSelect(option)}
              className="tap-scale flex w-full items-center justify-between py-3.5 text-left"
            >
              <span className="text-[15px] text-tg-text">{option}</span>
              {option === selected && <CheckCircleIcon className="h-5 w-5 text-tg-accent" />}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="tap-scale mt-2 w-full rounded-xl2 bg-tg-card2 py-3 text-[15px] font-semibold text-tg-text"
        >
          Yopish
        </button>
      </div>
    </div>
  )
}
