import type { Metadata } from 'next';
import { LegalStub } from '@/components/legal/LegalStub';
import { JsonLd } from '@/components/seo/JsonLd';
import { legalPageBySlug } from '@/content/legal';
import { pageJsonLd, pageMetadata } from '@/lib/seo';

const PAGE = legalPageBySlug('terms-of-service');
const PAGE_NODE = { href: `/${PAGE.slug}`, label: PAGE.title };

export const metadata: Metadata = pageMetadata({
  path: `/${PAGE.slug}`,
  title: PAGE.title,
  description: PAGE.description,
});

export default function TermsOfServiceRoute() {
  return (
    <>
      <JsonLd data={pageJsonLd({ page: PAGE_NODE, description: PAGE.description })} />
      <LegalStub page={PAGE} />
    </>
  );
}
