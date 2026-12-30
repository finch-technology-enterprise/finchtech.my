/**
 * Company facts and outbound destinations — the single source of truth for
 * anything that appears in more than one place.
 *
 * Every value here is verifiable:
 *  - Registration/address: SSM 201603312160, corroborated independently on
 *    nexmenu.my/about ("Operated by Finch Technology Enterprise (SSM …)").
 *  - WhatsApp: wa.me/60164525797, carried forward from the legacy site and the
 *    previous contact section. (60123456789 seen elsewhere in the monorepo is a
 *    test fixture, not a real number.)
 *  - Product routes: verified live 2026-09-02, all returning 200.
 *
 * Deliberately absent: founding year (the 2012 FinchVPN vs 2016 SSM dates are
 * unreconciled), customer counts, uptime figures, testimonials, partner logos.
 * None of those can be substantiated, so none are published.
 */

export const COMPANY = {
  name: 'Finch Technology',
  legalName: 'Finch Technology Enterprise',
  registrationNo: '201603312160',
  registrationAlt: 'MA0215195-D',
  legalForm: 'Sole proprietorship registered under the Registration of Businesses Act 1956',
  msic: ['62010', '63111', '62021'],
  email: 'support@finchtech.my',
  whatsappNumber: '60164525797',
  address: {
    line1: '5B, Jalan BPU 5',
    line2: 'Bandar Puchong Utama',
    postcode: '47100',
    city: 'Puchong',
    state: 'Selangor',
    country: 'Malaysia',
  },
  mapsUrl: 'https://maps.app.goo.gl/aYkckpagJbw4fjgKA',
  siteUrl: 'https://finchtech.my',
} as const;

export const ADDRESS_ONE_LINE = `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.postcode} ${COMPANY.address.city}, ${COMPANY.address.state}, ${COMPANY.address.country}`;

/**
 * WhatsApp deep link with a prefilled opening message.
 *
 * Kept short and conversational — this is the first line the recipient sees and
 * the sender can edit before sending. Long, formal openers ("I am interested in
 * learning more about your software solutions") read as automated and get
 * deleted before sending, which defeats the point.
 *
 * `context` frames the conversation so the team knows which surface the lead
 * came from, without any tracking cookie.
 */
export function whatsappUrl(context?: string): string {
  const message = context ? `Hi Finch, I'd like to ask about ${context}.` : `Hi Finch, I have an enquiry.`;
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MAILTO = `mailto:${COMPANY.email}`;

/**
 * NexMenu destinations — verified against live nexmenu.my pages.
 * Pricing lives at nexmenu.my/pricing; there is no free NexMenu plan.
 * nexmenu.my/demo and /auth/signup were removed on 2026-09-11, so "demo"
 * is the WhatsApp "Book a demo" link nexmenu.my/pricing itself uses
 * (+60 11-7503 5797). There is no signup deep-link to point at.
 */
export const NEXMENU = {
  origin: 'https://nexmenu.my',
  home: 'https://nexmenu.my',
  demo: 'https://wa.me/601175035797?text=Hi+NexMenu%21+I%27d+like+a+demo+and+to+discuss+NexMenu+pricing.+Please+help+me+choose+a+plan+and+check+my+setup.',
  product: 'https://nexmenu.my/product',
  pricing: 'https://nexmenu.my/pricing',
  contact: 'https://nexmenu.my/contact',
  security: 'https://nexmenu.my/security',
  legal: 'https://nexmenu.my/legal',
  privacy: 'https://nexmenu.my/privacy',
  terms: 'https://nexmenu.my/terms',
} as const;

export const GERAIKU = {
  origin: 'https://geraiku.my',
  home: 'https://geraiku.my',
  signup: 'https://geraiku.my/auth/signin?new=1',
  themes: 'https://geraiku.my/#tema',
  pricing: 'https://geraiku.my/#harga',
} as const;
