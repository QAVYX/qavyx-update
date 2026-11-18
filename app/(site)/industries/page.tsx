import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { ClientsListPage } from '@/components/clients/ClientsListPage';
import { fetchIndustries, fetchClients } from '@/lib/blog-api';
import { pageJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/industries',
  title: 'Industries We Serve & Client Case Studies',
  description:
    'Discover how QAVYX partners with enterprise leaders across Fintech, AI, Healthcare, E-Commerce, and Cloud Infrastructure.',
});

interface IndustriesPageProps {
  searchParams?: Promise<{ category?: string; industry?: string }>;
}

export default async function IndustriesRoute({ searchParams }: IndustriesPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const defaultIndustry =
    resolvedSearchParams?.category || resolvedSearchParams?.industry;

  const [industries, clients] = await Promise.all([
    fetchIndustries(4000),
    fetchClients({ timeoutMs: 5000 }),
  ]);

  const page = { href: '/industries', label: 'Industries' };
  const description =
    'Industries we serve, client case studies, and engineering solutions across enterprise verticals.';

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          page,
          description,
          type: 'CollectionPage',
        })}
      />

      <main className="bg-[#030504] min-h-screen selection:bg-[#2ABD00] selection:text-[#030504]">
        <div className="mx-auto max-w-[var(--qx-shell)] px-4 sm:px-6 md:px-8 py-6 sm:py-10">
          <ClientsListPage
            initialIndustries={industries}
            initialClients={clients}
            defaultIndustrySlug={defaultIndustry}
          />
        </div>
      </main>
    </>
  );
}
