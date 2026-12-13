import { notFound } from 'next/navigation';
import KennelClubsPage, { kennelClubMetadata } from '@/components/kennelclub/KennelClubsPage';

export const metadata = kennelClubMetadata('pl');

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'pl') notFound();
  return <KennelClubsPage params={{ locale }} />;
}
