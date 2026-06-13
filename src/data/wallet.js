// Mock wallet data for the current user.
export const walletData = {
  balance: 184500,
  currency: "so'm",
  username: '@tgshop_user',
  topupOptions: [50000, 100000, 200000, 500000],
}

// Mock promo codes used for the discount feature.
// In production these would be validated by the backend / admin panel.
export const promoCodes = {
  TGSHOP10: { type: 'percent', value: 10, label: '10% chegirma' },
  WELCOME15: { type: 'percent', value: 15, label: '15% chegirma' },
  STAR5000: { type: 'fixed', value: 5000, label: "5 000 so'm chegirma" },
}
