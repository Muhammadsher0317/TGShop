import Header from '../components/Header'
import PromoCodeCard from '../components/PromoCodeCard'

export default function Promo() {
  return (
    <div className="page-fade">
      <Header title="Promokod" subtitle="Chegirma kodini kiriting" showBack />

      <div className="px-4 py-4">
        <PromoCodeCard />
      </div>
    </div>
  )
}
