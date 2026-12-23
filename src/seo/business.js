// Single source of truth for the business facts that appear in structured data,
// meta tags and the sitemap. Everything here must match what's on the page —
// Google penalises schema that contradicts the visible content.
import { prices } from '../priceList.js'

export const SITE_URL = 'https://excursion-veli-bol.com'

export const business = {
  name: 'Veli Bol Excursions',
  alternateName: 'Excursion Veli Bol',
  legalNameNote: 'Family-run since 1994',
  foundingDate: '1994',
  telephone: '+385957420929',
  telephoneDisplay: '+385 95 742 09 29',
  email: 'milankarmelic@gmail.com',
  whatsapp: 'https://wa.me/385957420929',
  address: {
    street: 'Porat — Ul. Bolskih Pomoraca',
    locality: 'Bol',
    region: 'Brač',
    country: 'HR',
  },
  geo: { lat: 43.2621, lng: 16.6558 },
  mapUrl: 'https://maps.app.goo.gl/SpNcdWgtLhwKhRzH7',
  // Every profile the business controls. Listing them all lets Google collapse
  // them into one entity instead of guessing at several.
  sameAs: [
    'https://www.instagram.com/excursion_veli_bol/',
    'https://www.facebook.com/share/193sA2P542/',
    'https://www.tripadvisor.ca/Attraction_Review-g303802-d34501358-Reviews-Excursion_VELI_Bol-Bol_Brac_Island_Split_Dalmatia_County_Dalmatia.html',
    'https://maps.app.goo.gl/SpNcdWgtLhwKhRzH7',
  ],
  // The file name NN 132/2026 prescribes for public/cjenik/cjenik.xml, given to
  // the download; the URL itself must never change. See CLAUDE.md → Price list.
  // The client's number goes in front once it is in; live without it since 2026-12-23.
  priceListName: 'BROD_PORAT_BOLSKIH_POMORACA_BOL_01_USLUGE_1_20261214_1615.xml',
  rating: { value: '5', count: '38' },
}

// The ticket offer in the structured data. The figure comes from src/priceList.js.
export const pricing = {
  adult: String(prices.adult.price),
  currency: 'EUR',
  // Offers without an end date get flagged in Search Console; bump this when
  // the season's prices are confirmed.
  priceValidUntil: '2027-12-31',
}

// The <title> and meta description are per language — `meta` in src/i18n/*.js.
export const seo = {
  ogImage: `${SITE_URL}/og-image.jpg`,
  heroImage: `${SITE_URL}/images/hero.webp`,
}
