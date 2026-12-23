import { useLang } from '../i18n'
import { euro, prices } from '../priceList.js'

/** The base price the law wants beside a displayed price (NN 132/2026, 1583). */
export default function BasePrice({ id, className = '' }) {
  const { t } = useLang()
  return (
    <p className={`font-sans text-[10px] leading-snug ${className}`}>
      {t.priceList.baseOn} {euro(prices[id].base)}
    </p>
  )
}
