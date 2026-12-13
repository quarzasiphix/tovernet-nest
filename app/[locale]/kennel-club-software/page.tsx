import { notFound } from 'next/navigation';
import KennelClubsPage, { kennelClubMetadata } from '@/components/kennelclub/KennelClubsPage';

export const metadata = kennelClubMetadata('en');

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'en') notFound();
  return <KennelClubsPage params={{ locale }} />;
}
