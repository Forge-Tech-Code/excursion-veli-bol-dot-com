// Every price we charge, in EUR. The sections, the price table, the structured
// data and public/cjenik/cjenik.xml all have to agree with this list; the tests
// compare them. See CLAUDE.md → Price list before changing a price.
//
// `base` is the price on 2026-09-10 and never changes. `naziv` is the service's
// name in the XML file, which is in Croatian whatever the page's language.
export const priceList = [
  { id: 'adult', group: 'tour', price: 65, base: 65, naziv: 'Poludnevni izlet brodom iz Bola – odrasla osoba (po osobi)' },
  { id: 'child', group: 'tour', price: 32.5, base: 32.5, naziv: 'Poludnevni izlet brodom iz Bola – dijete od 4 do 10 godina (po osobi)' },
  { id: 'h1', group: 'private', price: 150, base: 150, naziv: 'Privatni izlet brodom u zalazak sunca, 1 sat (po najmu)' },
  { id: 'h2', group: 'private', price: 300, base: 300, naziv: 'Privatni izlet brodom u zalazak sunca, 2 sata (po najmu)' },
  { id: 'h3', group: 'private', price: 400, base: 400, naziv: 'Privatni izlet brodom u zalazak sunca, 3 sata (po najmu)' },
  { id: 'grill', group: 'food', price: 55, base: 55, naziv: 'Hrana na brodu – cijeli roštilj' },
  { id: 'kids', group: 'food', price: 30, base: 30, naziv: 'Hrana na brodu – dječji meni' },
  { id: 'cold', group: 'food', price: 20, base: 20, naziv: 'Hrana na brodu – hladni tanjur' },
  { id: 'pancakes', group: 'food', price: 10, base: 10, naziv: 'Hrana na brodu – samo palačinke' },
]

/** The same entries by id: `prices.adult.price`. */
export const prices = Object.fromEntries(priceList.map((p) => [p.id, p]))

// Which ages pay which ticket; under-4s go free.
export const ages = { adult: '10+', child: '4–10', infant: '0–4' }

/** 65 → '€65', 32.5 → '€32.50' */
export const euro = (n) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`
