import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import FuneralSolution from '@/components/FuneralSolution';
import { funeralMetadata } from '@/lib/funeral-solution';

export const metadata = funeralMetadata('en');
export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'en') notFound();
  unstable_setRequestLocale(locale);
  return <FuneralSolution locale={locale} />;
}
