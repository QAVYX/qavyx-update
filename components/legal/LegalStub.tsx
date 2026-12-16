import type { ReactNode } from 'react';
import type { LegalBlock, LegalPage } from '@/content/legal';
import { InnerPage } from '@/components/inner/InnerPage';
import { CONTACT } from '@/content/site';

/**
 * Renders a full legal document (`/privacy-policy` and `/terms-of-service`)
 * from the structured sections in `content/legal.ts`.
 *
 * `{email}` placeholders in any paragraph or list item are replaced with a
 * `mailto:` link to `CONTACT.email` from `content/site.ts`.
 */
function renderWithEmail(text: string): ReactNode {
  if (!text.includes('{email}')) return text;

  const parts = text.split('{email}');
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a
          href={`mailto:${CONTACT.email}`}
          className="text-qx-white underline underline-offset-4 transition-colors hover:text-qx-green focus-visible:text-qx-green"
        >
          {CONTACT.email}
        </a>
      ) : null}
    </span>
  ));
}

function renderBlock(block: LegalBlock, key: number): ReactNode {
  switch (block.type) {
    case 'p':
      return (
        <p key={key} className="whitespace-pre-line text-sm leading-relaxed text-qx-grey sm:text-base">
          {renderWithEmail(block.text)}
        </p>
      );
    case 'h3':
      return (
        <h3 key={key} className="pt-2 font-sans text-sm font-semibold text-qx-white sm:text-base">
          {block.text}
        </h3>
      );
    case 'ul':
      return (
        <ul key={key} className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-qx-grey sm:text-base">
          {block.items.map((item, i) => (
            <li key={i}>{renderWithEmail(item)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={key} className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-qx-grey sm:text-base">
          {block.items.map((item, i) => (
            <li key={i}>{renderWithEmail(item)}</li>
          ))}
        </ol>
      );
  }
}

export function LegalStub({ page }: { page: LegalPage }) {
  return (
    <InnerPage title={page.title}>
      <p className="mt-2 font-mono text-2xs uppercase tracking-[0.2em] text-qx-grey">
        Effective date: {page.effectiveDate} · Last updated: {page.lastUpdated}
      </p>

      <div className="mt-8 max-w-[68ch] space-y-8 border-t border-white/10 pt-8">
        {page.sections.map((section, index) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-sans text-lg font-semibold tracking-tight text-qx-white sm:text-xl">
              {index + 1}. {section.heading}
            </h2>
            {section.blocks.map((block, blockIndex) => renderBlock(block, blockIndex))}
          </section>
        ))}
      </div>
    </InnerPage>
  );
}
