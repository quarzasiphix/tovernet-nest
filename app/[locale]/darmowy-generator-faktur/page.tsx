import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import InvoiceGeneratorShowcase, { invoiceMetadata } from '@/components/InvoiceGeneratorShowcase';

export const metadata = invoiceMetadata('pl');

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'pl') notFound();
  unstable_setRequestLocale(locale);
  return <InvoiceGeneratorShowcase locale={locale} />;
}
