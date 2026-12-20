export const billingPaths = { pl: '/pl/dane-do-faktury/', en: '/en/billing-details/', nl: '/nl/factuurgegevens/' } as const;
export type BillingLocale = keyof typeof billingPaths;

export const billingCopy = {
  pl: { title: 'Dane do faktury', intro: 'Skorzystaj z poniższych danych, aby wystawić fakturę dla naszej firmy.', name: 'Nazwa firmy', address: 'Adres', country: 'Kraj', tax: 'NIP', registration: 'KRS', email: 'Kontakt', copy: 'Kopiuj wszystkie dane', copied: 'Skopiowano', failed: 'Nie udało się skopiować. Zaznacz i skopiuj dane ręcznie.', cta: 'Wystaw fakturę za darmo', prompt: 'Potrzebujesz generatora faktur?', note: 'Skopiuj dane powyżej i wprowadź je jako dane nabywcy w KsięgaI.', brand: 'KsięgaI', url: 'https://www.ksiegai.pl/darmowy-generator-faktur/', home: 'Strona główna' },
  en: { title: 'Billing details', intro: 'Use the details below to issue an invoice to our company.', name: 'Legal company name', address: 'Address', country: 'Country', tax: 'Polish tax ID (NIP)', registration: 'Polish company register (KRS)', email: 'Contact', copy: 'Copy all details', copied: 'Copied', failed: 'Copy failed. Select and copy the details manually.', cta: 'Create a free invoice', prompt: 'Need an invoice generator?', note: 'Copy the details above and enter them as the customer details in Dalvo.', brand: 'Dalvo', url: 'https://dalvo.work/en/tools/invoice-generator', home: 'Home' },
  nl: { title: 'Factuurgegevens', intro: 'Gebruik onderstaande gegevens om een factuur aan ons bedrijf op te stellen.', name: 'Officiële bedrijfsnaam', address: 'Adres', country: 'Land', tax: 'Pools fiscaal nummer (NIP)', registration: 'Pools handelsregister (KRS)', email: 'Contact', copy: 'Alle gegevens kopiëren', copied: 'Gekopieerd', failed: 'Kopiëren is mislukt. Selecteer en kopieer de gegevens handmatig.', cta: 'Gratis factuur maken', prompt: 'Nog geen factuur gemaakt?', note: 'Kopieer bovenstaande gegevens en vul ze in als klantgegevens in Dalvo.', brand: 'Dalvo', url: 'https://dalvo.work/en/tools/invoice-generator', home: 'Home' },
} as const;

export function billingMetadata(locale: BillingLocale) {
  const title = billingCopy[locale].title + ' | Tovernet';
  const origin = 'https://tovernet.online';
  return { title, description: billingCopy[locale].intro, alternates: { canonical: origin + billingPaths[locale], languages: { pl: origin + billingPaths.pl, en: origin + billingPaths.en, 'nl-NL': origin + billingPaths.nl } } };
}
