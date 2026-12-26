export const CONTACT = {
  brandPrefix: 'Customise Your',
  brandAccent: 'CRM',
  phoneDisplay: '+91 98189 35864',
  phoneHref: 'tel:+919818935864',
  whatsappNumber: '919818935864',
  whatsappHref:
    'https://wa.me/919818935864?text=Hi%2C%20I%27d%20like%20to%20book%20a%20live%20walkthrough%20demo%20of%20Customise%20Your%20CRM.',
  email: 'adityakumaryadav0912@gmail.com',
  emailHref: 'mailto:adityakumaryadav0912@gmail.com?subject=Demo%20Request%20%E2%80%94%20Customise%20Your%20CRM',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/adityakumaryadav0912@gmail.com',
} as const

export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
