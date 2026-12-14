import { useLang } from '../i18n'
import { ages, euro, priceList } from '../priceList.js'
import { business } from '../seo/business.js'

/** Every price with its base price, and the XML file the law requires. */
export default function PriceList() {
  const { t } = useLang()
  const p = t.priceList
  const { pricing } = t.essentials
  // Names come from the sections that sell each thing, so they cannot differ.
  const groups = [
    { key: 'tour', heading: p.tour, name: (id) => `${pricing[id]}, ${ages[id]}` },
    { key: 'private', heading: t.private.heading, name: (id) => t.private.tiers[id].duration },
    { key: 'food', heading: t.food.heading, name: (id) => t.food.menu[id].name },
  ]

  return (
    <section id="price-list" className="bg-navy py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <h2 className="section-heading-light text-center mb-8">{p.heading}</h2>

        <table className="w-full font-sans text-sm text-white">
          <thead className="text-xs text-white/70 align-bottom">
            <tr>
              <th scope="col" className="text-left font-medium pb-2">{p.service}</th>
              <th scope="col" className="w-24 sm:w-32 text-right font-medium pb-2">{p.base}</th>
              <th scope="col" className="w-24 sm:w-28 text-right font-medium pl-3 pb-2">{p.now}</th>
            </tr>
          </thead>
          {groups.map(({ key, heading, name }) => (
            <tbody key={key} className="border-t border-white/20">
              <tr>
                <th scope="rowgroup" colSpan={3} className="label text-left pt-5 pb-2">{heading}</th>
              </tr>
              {priceList.filter((item) => item.group === key).map(({ id, price, base }, i, rows) => (
                <tr key={id} className="align-baseline">
                  <th scope="row" className={`text-left font-normal py-1.5 ${i === rows.length - 1 ? 'pb-5' : ''}`}>
                    <span className="flex items-baseline gap-3">
                      {name(id)}
                      <span aria-hidden="true" className="hidden sm:block flex-1 border-b border-dotted border-white/30" />
                    </span>
                  </th>
                  <td className="text-right tabular-nums text-white/80">{euro(base)}</td>
                  <td className="text-right tabular-nums font-semibold text-base">{euro(price)}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>

        <div className="border-t border-white/20 pt-5 text-center font-sans text-xs text-white/70">
          <p>{p.note}</p>
          <a
            href="/cjenik/cjenik.xml"
            download={business.priceListName}
            className="inline-block mt-3 underline underline-offset-4 hover:text-white transition-colors"
          >
            {p.download}
          </a>
        </div>
      </div>
    </section>
  )
}
