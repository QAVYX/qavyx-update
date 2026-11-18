import React from 'react';
import Link from 'next/link';
import { ApiClient } from '@/lib/blog-api';

export interface ClientDetailPageViewProps {
  client: ApiClient;
  relatedClients?: ApiClient[];
}

export function ClientDetailPageView({ client, relatedClients = [] }: ClientDetailPageViewProps) {
  const bannerSrc =
    client.banner_image_url ||
    client.banner_image ||
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&auto=format&fit=crop&q=80';

  const logoSrc = client.logo_url || client.logo;
  const avatarSrc = client.testimonial_avatar_url || client.testimonial_avatar;

  const hasStats = Boolean(
    client.stat_1_value || client.stat_2_value || client.stat_3_value
  );

  return (
    <article className="bg-[#030504] text-white min-h-screen selection:bg-[#2ABD00] selection:text-black">
      {/* ==============================================================
          1. HERO COVER BANNER & HEADER
          ============================================================== */}
      <div className="relative min-h-[460px] sm:min-h-[520px] md:min-h-[580px] w-full overflow-hidden bg-black flex flex-col justify-between">
        {/* Banner Image with Opacity & Zoom */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bannerSrc}
          alt={client.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50 filter contrast-110"
        />

        {/* Dark Top & Bottom Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030504] via-[#030504]/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030504] via-transparent to-[#030504]" />

        {/* Ambient Glow */}
        <div className="pointer-events-none absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#2ABD00]/10 rounded-full blur-[140px]" />

        {/* Top Navigation Row: Back Link */}
        <div className="relative z-20 max-w-[var(--qx-shell)] w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex items-center justify-between">
          <Link
            href="/clients"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-xs font-mono font-medium text-gray-300 hover:text-white hover:border-[#2ABD00] transition-all"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>All Client Stories</span>
          </Link>

          {client.industry?.name && (
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-[#2ABD00]/40 bg-black/70 backdrop-blur-md text-2xs font-mono uppercase tracking-[0.2em] text-[#2ABD00]">
              {client.industry.name}
            </span>
          )}
        </div>

        {/* Bottom Hero Info Bar */}
        <div className="relative z-20 max-w-[var(--qx-shell)] w-full mx-auto px-4 sm:px-6 pb-10 sm:pb-14 pt-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            {/* Logo + Name */}
            <div className="flex items-center gap-4 sm:gap-5 mb-4">
              {logoSrc && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-black/90 border border-white/20 p-3.5 flex items-center justify-center shrink-0 shadow-[0_12px_28px_rgba(0,0,0,0.9)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoSrc}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain filter brightness-110"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#2ABD00] mb-1">
                  <span>{client.industry?.name || 'Enterprise'}</span>
                  {client.project_year && (
                    <>
                      <span>•</span>
                      <span className="text-gray-400">{client.project_year}</span>
                    </>
                  )}
                  {client.location && (
                    <>
                      <span>•</span>
                      <span className="text-gray-400">{client.location}</span>
                    </>
                  )}
                </div>

                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-white leading-tight">
                  {client.name}
                </h1>
              </div>
            </div>

            {/* Tagline */}
            {client.tagline && (
              <p className="text-base sm:text-lg md:text-xl text-gray-200 font-sans leading-relaxed max-w-2xl font-normal mt-2">
                {client.tagline}
              </p>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
            {client.website_url && (
              <a
                href={client.website_url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#2ABD00] text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#86ff66] hover:shadow-[0_0_20px_rgba(42,189,0,0.5)] transition-all transform hover:-translate-y-0.5"
              >
                <span>Visit Live Site</span>
                <span className="text-sm">↗</span>
              </a>
            )}

            <Link
              href="/who-we-are/contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-mono font-bold text-xs uppercase tracking-wider hover:border-[#2ABD00] hover:bg-[#2ABD00]/10 transition-all"
            >
              <span>Build Like This</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ==============================================================
          2. IMPACT METRICS BAR
          ============================================================== */}
      {hasStats && (
        <section className="border-y border-white/10 bg-[#061208]/90 backdrop-blur-xl relative z-10 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          <div className="max-w-[var(--qx-shell)] mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-center">
            {client.stat_1_value && (
              <div className="pt-4 sm:pt-0">
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2ABD00] font-sans tracking-tight drop-shadow-[0_0_16px_rgba(42,189,0,0.4)]">
                  {client.stat_1_value}
                </div>
                {client.stat_1_label && (
                  <div className="text-xs uppercase font-mono tracking-widest text-[#919A94] mt-2 font-semibold">
                    {client.stat_1_label}
                  </div>
                )}
              </div>
            )}

            {client.stat_2_value && (
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2ABD00] font-sans tracking-tight drop-shadow-[0_0_16px_rgba(42,189,0,0.4)]">
                  {client.stat_2_value}
                </div>
                {client.stat_2_label && (
                  <div className="text-xs uppercase font-mono tracking-widest text-[#919A94] mt-2 font-semibold">
                    {client.stat_2_label}
                  </div>
                )}
              </div>
            )}

            {client.stat_3_value && (
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2ABD00] font-sans tracking-tight drop-shadow-[0_0_16px_rgba(42,189,0,0.4)]">
                  {client.stat_3_value}
                </div>
                {client.stat_3_label && (
                  <div className="text-xs uppercase font-mono tracking-widest text-[#919A94] mt-2 font-semibold">
                    {client.stat_3_label}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ==============================================================
          3. DETAILED CASE STUDY, STORY & CHALLENGE/SOLUTION
          ============================================================== */}
      <section className="max-w-[var(--qx-shell)] mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
        {/* About the Partnership Story */}
        {(client.about || client.description) && (
          <div className="mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-2xs font-mono font-bold uppercase tracking-[0.25em] text-[#2ABD00] mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2ABD00]" />
              THE OVERVIEW
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans tracking-tight text-white mb-5">
              About the Partnership
            </h2>

            <div className="text-gray-300 text-base sm:text-lg leading-relaxed whitespace-pre-line font-sans border-l-2 border-[#2ABD00]/50 pl-4 sm:pl-6 py-1">
              {client.about || client.description}
            </div>
          </div>
        )}

        {/* The Challenge vs The Solution Grid */}
        {(client.challenge || client.solution) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-14 sm:mb-16">
            {client.challenge && (
              <div className="relative overflow-hidden rounded-2xl border border-red-500/30 bg-gradient-to-b from-[#180808]/90 via-[#100404]/95 to-[#060202] p-6 sm:p-8 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.8)]">
                <div className="h-1 w-20 bg-red-500 rounded-full mb-4" />
                <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-red-400 mb-2">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  <span>THE CHALLENGE</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Obstacles &amp; Constraints
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base font-sans">
                  {client.challenge}
                </p>
              </div>
            )}

            {client.solution && (
              <div className="relative overflow-hidden rounded-2xl border border-[#2ABD00]/40 bg-gradient-to-b from-[#08180a]/90 via-[#041006]/95 to-[#010602] p-6 sm:p-8 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.8)]">
                <div className="h-1 w-20 bg-[#2ABD00] rounded-full mb-4" />
                <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#2ABD00] mb-2">
                  <span className="h-2 w-2 rounded-full bg-[#2ABD00]" />
                  <span>OUR SOLUTION</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Architectural Breakthrough
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base font-sans">
                  {client.solution}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Services Delivered Chips */}
        {client.services && client.services.length > 0 && (
          <div className="mb-14 sm:mb-16 p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#919A94] mb-4 font-bold">
              SERVICES DELIVERED &amp; TECHNOLOGIES
            </h3>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {client.services.map((srv, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-[#06180a]/90 border border-[#2ABD00]/40 text-xs sm:text-sm font-mono text-gray-200 shadow-[0_0_8px_rgba(42,189,0,0.15)]"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Video Showcase (if provided) */}
        {client.video_url && (
          <div className="mb-14 sm:mb-16">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#919A94] mb-4 font-bold">
              VIDEO SHOWCASE
            </h3>
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black aspect-video flex items-center justify-center">
              {client.video_url.includes('youtube.com') || client.video_url.includes('youtu.be') ? (
                <iframe
                  src={client.video_url.replace('watch?v=', 'embed/')}
                  title={`${client.name} Video Showcase`}
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              ) : (
                <a
                  href={client.video_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#2ABD00] text-black font-mono font-bold text-xs uppercase"
                >
                  <span>Watch Showcase Video</span>
                  <span>▶</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Screenshot Gallery (if provided) */}
        {client.gallery && client.gallery.length > 0 && (
          <div className="mb-14 sm:mb-16">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#919A94] mb-4 font-bold">
              PROJECT SCREENSHOTS &amp; SAMPLES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {client.gallery.map((imgUrl, gIdx) => (
                <div
                  key={gIdx}
                  className="rounded-xl overflow-hidden border border-white/10 bg-black aspect-video relative group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`${client.name} sample ${gIdx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==============================================================
            4. CLIENT TESTIMONIAL ENDORSEMENT
            ============================================================== */}
        {client.testimonial_quote && (
          <div className="my-12 sm:my-16 relative overflow-hidden rounded-3xl border border-[#2ABD00]/40 bg-gradient-to-r from-[#031806]/80 via-[#071d0b]/90 to-[#020b04]/90 p-8 sm:p-12 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(42,189,0,0.2)]">
            {/* Quotation SVG Icon */}
            <svg
              className="w-10 h-10 text-[#2ABD00]/30 mb-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <blockquote className="text-xl sm:text-2xl md:text-3xl italic text-gray-100 font-sans leading-relaxed mb-8">
              &ldquo;{client.testimonial_quote}&rdquo;
            </blockquote>

            <div className="flex items-center gap-4">
              {avatarSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarSrc}
                  alt={client.testimonial_author || client.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#2ABD00]/60 shadow-[0_0_12px_rgba(42,189,0,0.3)]"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#2ABD00]/20 border border-[#2ABD00]/40 flex items-center justify-center font-bold text-white">
                  {(client.testimonial_author || 'C').charAt(0)}
                </div>
              )}

              <div>
                <div className="font-bold text-white text-base sm:text-lg font-sans">
                  {client.testimonial_author || 'Client Partner'}
                </div>
                {client.testimonial_position && (
                  <div className="text-xs sm:text-sm font-mono text-[#919A94]">
                    {client.testimonial_position}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            5. RELATED CLIENTS (IF ANY)
            ============================================================== */}
        {relatedClients && relatedClients.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-[#2ABD00] font-bold mb-6">
              MORE {client.industry?.name ? client.industry.name.toUpperCase() : ''} CASE STUDIES
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {relatedClients.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/clients/${rel.slug || rel.id}`}
                  className="group block p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-[#2ABD00]/60 transition-all"
                >
                  <div className="text-base font-bold text-white group-hover:text-[#2ABD00] transition-colors">
                    {rel.name}
                  </div>
                  {rel.tagline && (
                    <div className="text-xs text-[#919A94] line-clamp-2 mt-1">
                      {rel.tagline}
                    </div>
                  )}
                  <div className="text-[11px] font-mono text-[#2ABD00] mt-3 flex items-center gap-1">
                    <span>Read Story</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ==============================================================
            6. BOTTOM CTA
            ============================================================== */}
        <div className="mt-16 sm:mt-20 p-8 sm:p-12 rounded-3xl border border-white/15 bg-gradient-to-b from-[#051508]/80 to-black text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-2 text-2xs font-mono font-bold uppercase tracking-[0.25em] text-[#2ABD00] mb-3">
            NEXT-LEVEL ARCHITECTURE
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans text-white mb-4">
            Ready to Build Your High-Growth Platform?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto mb-8 font-sans">
            Our engineers partner with ambitious founders and enterprise leaders to architect resilient, scalable systems that accelerate conversion and uptime.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/who-we-are/contact"
              className="px-6 py-3 rounded-full bg-[#2ABD00] text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#86ff66] hover:shadow-[0_0_20px_rgba(42,189,0,0.5)] transition-all"
            >
              Start a Conversation →
            </Link>
            <Link
              href="/launchpad"
              className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-mono font-bold text-xs uppercase tracking-wider hover:border-[#2ABD00] hover:bg-[#2ABD00]/10 transition-all"
            >
              Explore Launchpad
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

export default ClientDetailPageView;
