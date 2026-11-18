import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { ClientsListPage } from '@/components/clients/ClientsListPage';
import { fetchIndustries, fetchClients } from '@/lib/blog-api';
import { pageJsonLd, pageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/clients',
  title: 'Client Work & Industry Verticals',
  description:
    'Explore QAVYX client case studies across Fintech, AI Platforms, Healthcare, E-Commerce, and Cloud Infrastructure.',
});

interface ClientsPageProps {
  searchParams?: Promise<{ industry?: string }>;
}

export default async function ClientsRoute({ searchParams }: ClientsPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const defaultIndustry = resolvedSearchParams?.industry;

  const [industries, clients] = await Promise.all([
    fetchIndustries(4000),
    fetchClients({ timeoutMs: 5000 }),
  ]);

  const page = { href: '/clients', label: 'Clients & Industries' };
  const description =
    'Client case studies, architecture breakthroughs, and impact metrics across modern industries.';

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
