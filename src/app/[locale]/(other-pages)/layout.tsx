import { getMessages } from 'next-intl/server';
import type { ReactNode } from 'react';
import FountainStructuredData from '@/components/FountainStructuredData';
import { SITE } from '@/lib/site';

export default async function OtherPagesLayout({ children }: { children: ReactNode }) {
  const { faq } = await getMessages();
  return (
    <>
      <FountainStructuredData items={faq.items} coordinates={{ latitude: SITE.latitude, longitude: SITE.longitude }} />
      {children}
    </>
  );
}
