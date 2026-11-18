import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { ClientDetailPageView } from '@/components/clients/ClientDetailPageView';
import { fetchClientBySlug, fetchClients } from '@/lib/blog-api';
import { SITE_URL } from '@/lib/seo';

interface ClientDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ClientDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = await fetchClientBySlug(slug, 3500);

  if (!client) {
    return {
      title: 'Client Story Not Found — QAVYX',
    };
  }

  const title =
    client.meta_title ||
    `${client.name} Case Study | QAVYX High-Scale Engineering`;
  const description =
    client.meta_description ||
    client.tagline ||
    client.description ||
    `How QAVYX architected digital solutions and high-throughput systems for ${client.name}.`;

  const canonicalUrl = `${SITE_URL}/clients/${client.slug || client.id}`;
  const ogImage =
    client.banner_image_url || client.logo_url || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonicalUrl,
      images: ogImage ? [ogImage] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ClientDetailPage({ params }: ClientDetailPageProps) {
  const { slug } = await params;
  const client = await fetchClientBySlug(slug, 5000);

  if (!client) {
    notFound();
  }

  // Pre-fetch related case studies in the same industry
  let relatedClients: typeof client[] = [];
  try {
    const allInIndustry = await fetchClients({
      industry_id: client.industry_id,
      timeoutMs: 4000,
    });
    relatedClients = allInIndustry
      .filter((c) => c.id !== client.id)
      .slice(0, 3);
  } catch {
    relatedClients = [];
  }

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: client.name,
    description: client.tagline || client.description,
    image: client.banner_image_url || client.logo_url,
    publisher: {
      '@type': 'Organization',
      name: 'QAVYX',
      url: SITE_URL,
    },
    about: {
      '@type': 'Organization',
      name: client.name,
      url: client.website_url,
    },
  };

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ClientDetailPageView
        client={client}
        relatedClients={relatedClients}
      />
    </>
  );
}
