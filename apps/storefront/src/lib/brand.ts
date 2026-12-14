/**
 * Business details shown across the storefront (footer, contact page, policies).
 *
 * TODO before launch: replace every "TBD" value with real details. The
 * Consumer Protection (E-Commerce) Rules 2020 require seller name and address
 * and a grievance officer's name and contact to be visible on the site, and
 * PhonePe checks for them during merchant onboarding.
 */
export const BRAND = {
  name: "Morimasa",
  tagline: "Women's ethnic & contemporary wear",
  supportEmail: "care@morimasa.in",
  supportPhone: "TBD",
  whatsappNumber: "", // digits with country code, e.g. "919876543210"
  supportHours: "Mon-Sat, 10am-7pm IST",
  legalEntity: "TBD",
  registeredAddress: "TBD",
  gstin: "TBD",
  grievanceOfficer: {
    name: "TBD",
    email: "grievance@morimasa.in",
  },
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    pinterest: "https://pinterest.com/",
  },
} as const
