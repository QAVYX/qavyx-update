'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { reveal, stagger } from '@/lib/reveal';
import { ApiIndustry, ApiClient, getClientSlug } from '@/lib/blog-api';

export interface ClientsListPageProps {
  initialIndustries: ApiIndustry[];
  initialClients: ApiClient[];
  defaultIndustrySlug?: string;
}

export function ClientsListPage({
  initialIndustries,
  initialClients,
  defaultIndustrySlug,
}: ClientsListPageProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>(
    defaultIndustrySlug || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Active industry object if not 'all'
  const activeIndustryObj = useMemo(() => {
    if (selectedIndustry === 'all') return null;
    return (
      initialIndustries.find(
        (ind) =>
          ind.slug === selectedIndustry ||
          String(ind.id) === selectedIndustry ||
          ind.name.toLowerCase() === selectedIndustry.toLowerCase()
      ) || null
    );
  }, [selectedIndustry, initialIndustries]);

  // Filter clients by category tab & search query
  const filteredClients = useMemo(() => {
    return initialClients.filter((client) => {
      // Industry filter
      if (selectedIndustry !== 'all') {
        const matchesIndustryId =
          activeIndustryObj && client.industry_id === activeIndustryObj.id;
        const matchesIndustrySlug =
          client.industry?.slug === selectedIndustry ||
          client.industry?.name.toLowerCase() === selectedIndustry.toLowerCase();
        if (!matchesIndustryId && !matchesIndustrySlug) {
          return false;
        }
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nameMatch = client.name?.toLowerCase().includes(q);
        const taglineMatch = client.tagline?.toLowerCase().includes(q);
        const descMatch = client.description?.toLowerCase().includes(q);
        const locationMatch = client.location?.toLowerCase().includes(q);
        const servicesMatch = client.services?.some((s) =>
          s.toLowerCase().includes(q)
        );
        const industryMatch = client.industry?.name?.toLowerCase().includes(q);

        return (
          nameMatch ||
          taglineMatch ||
          descMatch ||
          locationMatch ||
          servicesMatch ||
          industryMatch
        );
      }

      return true;
    });
  }, [initialClients, selectedIndustry, activeIndustryObj, searchQuery]);

  // Compute counts per category
  const countsByIndustry = useMemo(() => {
    const counts: Record<string, number> = { all: initialClients.length };
    initialIndustries.forEach((ind) => {
      counts[ind.slug] = initialClients.filter(
        (c) =>
          c.industry_id === ind.id ||
          c.industry?.slug === ind.slug ||
          c.industry?.name.toLowerCase() === ind.name.toLowerCase()
      ).length;
    });
    return counts;
  }, [initialIndustries, initialClients]);

  return (
    <div className="relative w-full text-white">
      {/* Soft Ambient Background Lighting */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[400px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(42,189,0,0.12)_0%,rgba(0,0,0,0)_70%)] blur-3xl" />

      {/* ==============================================================
          HERO HEADER SECTION
          ============================================================== */}
      <section {...reveal} className="relative w-full pt-2 pb-8 sm:pb-12 text-center max-w-[var(--qx-shell)] mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2ABD00]/40 bg-[#06180a]/80 backdrop-blur-md mb-4 shadow-[0_0_12px_rgba(42,189,0,0.2)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2ABD00] animate-pulse" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#2ABD00]">
            INDUSTRIES &amp; CLIENT WORK
          </span>
        </div>

        <h1 className="qx-display text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] mb-4 sm:mb-5">
          Engineering High-Impact{' '}
          <span className="text-[#2ABD00] drop-shadow-[0_0_24px_rgba(42,189,0,0.5)]">
            Digital Architecture
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-[#919A94] font-sans leading-relaxed max-w-2xl mx-auto font-normal">
          Explore our client partnerships across key industry verticals. From edge-accelerated fintech routing to autonomous AI pipelines and headless commerce.
        </p>
      </section>

      {/* ==============================================================
          CATEGORY TABS & SEARCH CONTROLS
          ============================================================== */}
      <section className="relative z-10 mb-8 sm:mb-12">
        {/* Horizontal Scrollable Tabs Bar */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 sm:gap-2.5 pb-3 px-1">
          {/* "All" Tab */}
          <button
            onClick={() => setSelectedIndustry('all')}
            className={`group shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
              selectedIndustry === 'all'
                ? 'bg-[#2ABD00]/15 text-[#2ABD00] border border-[#2ABD00] shadow-[0_0_16px_rgba(42,189,0,0.3)]'
                : 'bg-white/[0.03] text-gray-400 border border-white/10 hover:border-white/20 hover:text-white'
            }`}
          >
            <span>All Industries</span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                selectedIndustry === 'all'
                  ? 'bg-[#2ABD00]/25 text-[#2ABD00]'
                  : 'bg-white/5 text-gray-500'
              }`}
            >
              {countsByIndustry.all || 0}
            </span>
          </button>

          {/* Industry Specific Tabs */}
          {initialIndustries.map((industry) => {
            const isSelected =
              selectedIndustry === industry.slug ||
              selectedIndustry === String(industry.id);
            const count = countsByIndustry[industry.slug] ?? 0;

            return (
              <button
                key={industry.id}
                onClick={() => setSelectedIndustry(industry.slug)}
                className={`group shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2ABD00]/15 text-[#2ABD00] border border-[#2ABD00] shadow-[0_0_16px_rgba(42,189,0,0.3)]'
                    : 'bg-white/[0.03] text-gray-400 border border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                <span>{industry.name}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-[#2ABD00]/25 text-[#2ABD00]'
                      : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar & Result Counter */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-[var(--qx-shell)] mx-auto px-1">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients, tech, services..."
              className="w-full bg-[#080d08] border border-white/15 focus:border-[#2ABD00] focus:ring-1 focus:ring-[#2ABD00] rounded-xl px-3.5 py-2 pl-9 text-xs sm:text-sm text-white placeholder-gray-500 outline-none transition-all duration-200"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="text-xs font-mono text-gray-400">
            Showing <span className="text-[#2ABD00] font-bold">{filteredClients.length}</span>{' '}
            {filteredClients.length === 1 ? 'client partnership' : 'client partnerships'}
          </div>
        </div>

        {/* Active Industry Focus Banner */}
        {activeIndustryObj && activeIndustryObj.description && (
          <div className="mt-6 max-w-[var(--qx-shell)] mx-auto p-4 rounded-xl border border-[#2ABD00]/30 bg-gradient-to-r from-[#031806]/80 via-[#071d0b]/90 to-[#020b04]/90 backdrop-blur-md flex items-center gap-3.5">
            <div className="h-8 w-8 rounded-lg bg-[#2ABD00]/20 border border-[#2ABD00]/40 flex items-center justify-center shrink-0 text-[#2ABD00]">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#2ABD00] font-bold">
                {activeIndustryObj.name} Vertical Focus
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                {activeIndustryObj.description}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ==============================================================
          CLIENT CARDS GRID
          ============================================================== */}
      {filteredClients.length === 0 ? (
        <div className="my-16 text-center py-16 px-4 rounded-2xl border border-white/10 bg-white/[0.01]">
          <div className="w-12 h-12 rounded-full bg-white/5 mx-auto flex items-center justify-center mb-4 text-gray-400">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">No Client Stories Found</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto mb-5">
            No partnerships matched your active filter or search query. Try clearing your search term or select &quot;All Industries&quot;.
          </p>
          <button
            onClick={() => {
              setSelectedIndustry('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-[#2ABD00]/20 border border-[#2ABD00]/40 text-[#2ABD00] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#2ABD00]/30 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 relative z-10 pb-16">
          {filteredClients.map((client, idx) => {
            const slug = getClientSlug(client);
            const destinationUrl = `/clients/${slug}`;

            const bannerSrc =
              client.banner_image_url ||
              client.banner_image ||
              'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';

            const logoSrc = client.logo_url || client.logo;

            return (
              <article
                key={client.id}
                data-rv
                style={stagger(idx + 1)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#06180a]/90 via-[#031006]/95 to-[#010602]/98 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.85)] hover:border-[#2ABD00]/70 hover:shadow-[0_16px_45px_rgba(0,0,0,0.95),0_0_28px_rgba(42,189,0,0.3)] transition-all duration-500 ease-out"
              >
                {/* Top specular highlight rim */}
                <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 group-hover:via-[#2ABD00] to-transparent transition-colors duration-500 z-20" />

                <div>
                  {/* Card Cover Banner & Logo Frame */}
                  <div className="relative w-full h-[180px] xs:h-[200px] overflow-hidden bg-black">
                    {/* Banner Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={bannerSrc}
                      alt={client.name}
                      className="w-full h-full object-cover filter contrast-105 brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Fade to Bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020b04] via-[#020b04]/50 to-transparent pointer-events-none" />

                    {/* Industry Vertical Pill */}
                    {client.industry?.name && (
                      <div className="absolute top-3 left-3 z-10">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-[#2ABD00]/50 bg-black/80 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.16em] text-[#2ABD00] shadow-[0_0_8px_rgba(42,189,0,0.35)]">
                          {client.industry.name}
                        </span>
                      </div>
                    )}

                    {/* Project Year Pill */}
                    {client.project_year && (
                      <div className="absolute top-3 right-3 z-10">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-white/20 bg-black/70 backdrop-blur-md text-[10px] font-mono text-gray-300">
                          {client.project_year}
                        </span>
                      </div>
                    )}

                    {/* Floating Company Logo */}
                    {logoSrc && (
                      <div className="absolute -bottom-3 left-4 z-20 w-14 h-14 rounded-xl bg-black/90 border border-white/20 p-2 flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.8)] group-hover:border-[#2ABD00]/70 transition-colors">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logoSrc}
                          alt={client.name}
                          className="max-w-full max-h-full object-contain filter brightness-110"
                        />
                      </div>
                    )}
                  </div>

                  {/* Card Main Body */}
                  <div className="p-5 pt-5 flex flex-col gap-2.5">
                    {/* Client Name */}
                    <h3 className="text-xl font-bold text-white font-sans tracking-tight group-hover:text-[#2ABD00] transition-colors leading-tight">
                      <Link href={destinationUrl}>{client.name}</Link>
                    </h3>

                    {/* Tagline / Description */}
                    {(client.tagline || client.description) && (
                      <p className="text-xs sm:text-[13px] text-[#919A94] font-sans leading-relaxed line-clamp-2">
                        {client.tagline || client.description}
                      </p>
                    )}

                    {/* Impact Metric Pill (if provided) */}
                    {client.stat_1_value && (
                      <div className="mt-1 inline-flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/10 w-fit">
                        <span className="text-sm font-bold text-[#2ABD00] font-mono">
                          {client.stat_1_value}
                        </span>
                        {client.stat_1_label && (
                          <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">
                            {client.stat_1_label}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Services Chips */}
                    {client.services && client.services.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {client.services.slice(0, 3).map((srv, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300"
                          >
                            {srv}
                          </span>
                        ))}
                        {client.services.length > 3 && (
                          <span className="inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-gray-400">
                            +{client.services.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Location/Type + Action Link */}
                <div className="px-5 py-3.5 border-t border-white/10 bg-black/40 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-[#919A94] truncate max-w-[55%]">
                    {client.client_type || client.location || 'Client Partnership'}
                  </div>

                  <Link
                    href={destinationUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#2ABD00] group-hover:text-[#86ff66] transition-colors"
                  >
                    <span>View Story</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ClientsListPage;
