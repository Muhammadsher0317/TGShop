import { createContext, useContext, useMemo, useState, useCallback } from 'react'

/* eslint-disable react-refresh/only-export-components */
import { promoCodes } from '../data/wallet'

const PromoContext = createContext(null)

export function PromoProvider({ children }) {
  const [appliedCode, setAppliedCode] = useState(null)
  const [error, setError] = useState('')

  const applyCode = useCallback((rawCode) => {
    const code = rawCode.trim().toUpperCase()
    if (!code) return

    const found = promoCodes[code]
    if (!found) {
      setError("Promokod topilmadi yoki muddati o'tgan")
      setAppliedCode(null)
      return
    }

    setError('')
    setAppliedCode({ code, ...found })
  }, [])

  const clearCode = useCallback(() => {
    setAppliedCode(null)
    setError('')
  }, [])

  /** Apply the active promo discount to a price. */
  const applyDiscount = useCallback(
    (price) => {
      if (!appliedCode) return price
      if (appliedCode.type === 'percent') {
        return Math.max(0, Math.round(price * (1 - appliedCode.value / 100)))
      }
      return Math.max(0, price - appliedCode.value)
    },
    [appliedCode],
  )

  const value = useMemo(
    () => ({ appliedCode, error, applyCode, clearCode, applyDiscount }),
    [appliedCode, error, applyCode, clearCode, applyDiscount],
  )

  return <PromoContext.Provider value={value}>{children}</PromoContext.Provider>
}

export function usePromo() {
  const ctx = useContext(PromoContext)
  if (!ctx) throw new Error('usePromo must be used within a PromoProvider')
  return ctx
}
