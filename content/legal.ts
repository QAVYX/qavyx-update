/**
 * `/privacy-policy` and `/terms-of-service` — the full legal documents.
 *
 * SOURCE: the Privacy Policy and Terms of Service supplied by the client
 * (both effective 14 December 2026). These replace the earlier "being
 * prepared" stubs; the text below is the client's own wording, not generated
 * boilerplate, and should only be edited with the client's / legal sign-off.
 *
 * ## Shape
 *
 * Each page is a list of sections; each section is a heading plus an ordered
 * list of blocks (paragraph, sub-heading, bullet list, numbered list). The
 * route renders the sections in order and numbers them from 1, so headings
 * here carry no leading "1." — reordering a section renumbers the rest.
 *
 * `{email}` inside any string is substituted at render with `CONTACT.email`
 * from `content/site.ts`, so the general enquiries address has one owner.
 * The Grievance Officer's address is deliberately a literal: it is a
 * different mailbox with a named person attached, not the general address.
 *
 * ## Open items before launch
 *
 * - Terms §23 still contains the client's placeholder
 *   `[Insert Agreed City, State, India]`. It must be replaced with the
 *   agreed jurisdiction before the page goes live.
 * - The documents call the business both "Qavyx Digital Growth Agency"
 *   (preamble) and "Qavyx Digital Marketing Services" (contact block). Kept
 *   as supplied; worth confirming which is the legal entity name.
 */

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: readonly string[] }
  | { type: 'ol'; items: readonly string[] };

export interface LegalSection {
  heading: string;
  blocks: readonly LegalBlock[];
}

export interface LegalPage {
  /** Route, matching `LEGAL_LINKS` in `content/site.ts`. */
  slug: string;
  /** §63's own label for the link, which is also the page's `<h1>`. */
  title: string;
  /**
   * Meta description / OG description for the route's `pageMetadata`. Plain
   * text with no placeholders, so it needs no substitution at render.
   */
  description: string;
  /** Shown under the `<h1>`, e.g. "Effective date: 14 December 2026". */
  effectiveDate: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

const p = (text: string): LegalBlock => ({ type: 'p', text });
const h3 = (text: string): LegalBlock => ({ type: 'h3', text });
const ul = (...items: string[]): LegalBlock => ({ type: 'ul', items });
const ol = (...items: string[]): LegalBlock => ({ type: 'ol', items });

const PRIVACY_POLICY: LegalPage = {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  description:
    'How Qavyx collects, uses, shares and protects personal information across its website, services and communication channels.',
  effectiveDate: '14 December 2026',
  lastUpdated: '14 December 2026',
  sections: [
    {
      heading: 'Introduction',
      blocks: [
        p(
          'Qavyx Digital Growth Agency (“Qavyx”, “we”, “our” or “us”) respects the privacy and confidentiality of individuals who visit our website, communicate with us, use our services or engage with our business.',
        ),
        p(
          'This Privacy Policy explains how Qavyx collects, receives, uses, stores, processes, shares and protects personal information through its website, digital platforms, communication channels and business operations.',
        ),
        p(
          'By accessing our website or voluntarily providing personal information, you acknowledge that you have read this Privacy Policy.',
        ),
      ],
    },
    {
      heading: 'Scope of This Policy',
      blocks: [
        p('This Policy applies to:'),
        ul(
          'Visitors accessing our official website.',
          'Existing and prospective clients.',
          'Individuals submitting enquiries or requesting quotations.',
          'Business partners, vendors and service providers.',
          'Individuals communicating with Qavyx through email, WhatsApp, social media or other platforms.',
        ),
      ],
    },
    {
      heading: 'Information We Collect',
      blocks: [
        p(
          'Depending on your interaction with Qavyx, we may collect the following categories of information:',
        ),
        h3('A. Personal Information'),
        ul(
          'Full name.',
          'Email address.',
          'Contact number.',
          'Business name and designation.',
          'Country, city and business address.',
        ),
        h3('B. Business Information'),
        ul(
          'Company profile and business details.',
          'Website and social media account information.',
          'Marketing requirements and business objectives.',
          'Project briefs, communications and feedback.',
        ),
        h3('C. Technical Information'),
        ul(
          'IP address.',
          'Browser type and device information.',
          'Website usage information.',
          'Cookies and similar tracking technologies.',
          'Pages visited and interaction data.',
        ),
        h3('D. Payment Information'),
        p(
          'Where payments are made for our services, relevant transaction details may be collected or processed through authorised payment service providers. Qavyx does not intend to retain complete payment card credentials unless legally and operationally necessary through an appropriately secured system.',
        ),
      ],
    },
    {
      heading: 'How We Collect Information',
      blocks: [
        p('We may collect information through:'),
        ul(
          'Website enquiry and contact forms.',
          'Email and telephone communications.',
          'WhatsApp and other messaging applications.',
          'Social media platforms.',
          'Client onboarding and project documentation.',
          'Contracts, invoices and payment processes.',
          'Cookies and website analytics tools.',
          'Information voluntarily provided by clients and business partners.',
        ),
      ],
    },
    {
      heading: 'Purpose of Processing Information',
      blocks: [
        p(
          'Qavyx may use personal and business information for the following legitimate business purposes:',
        ),
        ol(
          'Responding to enquiries and service requests.',
          'Preparing quotations, proposals and service agreements.',
          'Providing digital marketing and consultancy services.',
          'Managing social media accounts and advertising campaigns.',
          'Developing websites and digital solutions.',
          'Providing SEO and online growth services.',
          'Implementing WhatsApp automation and AI-powered business solutions.',
          'Managing client relationships and project communications.',
          'Processing payments, invoices and accounting records.',
          'Improving website performance and customer experience.',
          'Sending service updates, announcements and promotional communications where permitted.',
          'Preventing fraud, misuse, unauthorised access and security incidents.',
          'Complying with applicable legal and regulatory obligations.',
        ),
      ],
    },
    {
      heading: 'Sharing and Disclosure of Information',
      blocks: [
        p('Qavyx does not sell personal information to third parties.'),
        p(
          'However, information may be shared where reasonably necessary with:',
        ),
        ul(
          'Hosting and cloud service providers.',
          'Payment gateways and financial service providers.',
          'Website development and analytics providers.',
          'Advertising and social media platforms.',
          'CRM and communication service providers.',
          'WhatsApp and automation service providers.',
          'AI technology and software providers.',
          'Professional advisers, auditors and legal consultants.',
          'Government authorities or law enforcement agencies where legally required.',
        ),
        p(
          'Such sharing shall be limited to the purposes for which the information is required, subject to applicable law and appropriate contractual or security safeguards.',
        ),
      ],
    },
    {
      heading: 'Third-Party Platforms and Services',
      blocks: [
        p(
          'Our services may involve third-party platforms, including Meta, Instagram, Facebook, Google, WhatsApp and other digital service providers.',
        ),
        p(
          'Qavyx does not own or control these platforms and is not responsible for their independent privacy practices, security policies, service interruptions or changes in their terms.',
        ),
        p(
          'Users and clients are encouraged to review the privacy policies of the respective platforms.',
        ),
      ],
    },
    {
      heading: 'Cookies and Tracking Technologies',
      blocks: [
        p(
          'Our website may use cookies, analytics tools and similar technologies to:',
        ),
        ul(
          'Improve website functionality.',
          'Understand visitor behaviour.',
          'Analyse website traffic.',
          'Remember user preferences.',
          'Improve marketing and advertising performance.',
        ),
        p(
          'Users may manage cookie preferences through available website controls or browser settings. Certain website features may not function properly if cookies are disabled.',
        ),
      ],
    },
    {
      heading: 'Data Retention',
      blocks: [
        p(
          'Qavyx retains personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, provide services, maintain business records, resolve disputes and comply with applicable legal obligations.',
        ),
        p(
          'When information is no longer required, it will be securely deleted, anonymised or otherwise disposed of, subject to applicable retention requirements.',
        ),
      ],
    },
    {
      heading: 'Data Security',
      blocks: [
        p(
          'Qavyx adopts reasonable technical, organisational and administrative measures designed to protect information against unauthorised access, disclosure, alteration, loss, misuse or destruction.',
        ),
        p(
          'However, no internet-based transmission or electronic storage system can be guaranteed to be completely secure.',
        ),
      ],
    },
    {
      heading: 'User Rights and Privacy Requests',
      blocks: [
        p(
          'Subject to applicable laws and their commencement, individuals may have rights concerning their personal information, including:',
        ),
        ul(
          'Requesting information about personal data processing.',
          'Requesting correction or updating of inaccurate information.',
          'Requesting erasure of personal information where legally applicable.',
          'Withdrawing consent where processing is based on consent.',
          'Raising grievances concerning the processing of personal information.',
          'Exercising other rights available under applicable data protection legislation.',
        ),
        p(
          'Requests may be submitted using the contact details provided below. Qavyx may request reasonable verification of identity before processing a request.',
        ),
      ],
    },
    {
      heading: 'Children’s Privacy',
      blocks: [
        p(
          'Our website and services are primarily intended for businesses and individuals legally capable of entering into contractual relationships.',
        ),
        p(
          'Qavyx does not knowingly seek to collect children’s personal information without the legally required authorisation and safeguards.',
        ),
      ],
    },
    {
      heading: 'International Data Transfers',
      blocks: [
        p(
          'As Qavyx may serve clients across different countries, certain information may be processed or stored through service providers located outside India.',
        ),
        p(
          'Any applicable cross-border transfer shall be subject to relevant Indian data protection requirements and other applicable laws.',
        ),
      ],
    },
    {
      heading: 'Changes to This Privacy Policy',
      blocks: [
        p(
          'Qavyx reserves the right to update or modify this Privacy Policy from time to time to reflect changes in business operations, technology, services or applicable laws.',
        ),
        p(
          'The updated version shall be published on our official website with the revised effective date.',
        ),
      ],
    },
    {
      heading: 'Contact and Grievance Redressal',
      blocks: [
        p('For privacy-related questions, complaints or requests, please contact:'),
        p(
          'Qavyx Digital Marketing Services\nWebsite: https://qavyx.com\nEmail: {email}\nBusiness Address: Noble Arcade Tower, Sub Treasury Rd - Caltex Kannur 670002',
        ),
        p(
          'Grievance Officer / Privacy Contact: Adv. Afra Asharaf [COO & Legal] - coo@qavyx.com',
        ),
        p(
          'Qavyx will endeavour to acknowledge and address privacy-related complaints within a reasonable period and in accordance with applicable law.',
        ),
      ],
    },
    {
      heading: 'Governing Law',
      blocks: [
        p(
          'This Privacy Policy shall be governed by the laws of India, subject to applicable data protection and privacy laws in the jurisdictions where Qavyx operates.',
        ),
      ],
    },
  ],
};

const TERMS_OF_SERVICE: LegalPage = {
  slug: 'terms-of-service',
  title: 'Terms of Service',
  description:
    'The terms that govern the use of the Qavyx website and the digital marketing, web, SEO, automation and AI services we provide.',
  effectiveDate: '14 December 2026',
  lastUpdated: '14 December 2026',
  sections: [
    {
      heading: 'Introduction and Acceptance',
      blocks: [
        p('Welcome to Qavyx Digital Growth Agency (“Qavyx”, “we”, “our” or “us”).'),
        p(
          'These Terms of Service govern access to and use of our website, digital platforms and services.',
        ),
        p(
          'By accessing our website, submitting an enquiry, requesting a quotation, purchasing a service or entering into a service agreement with Qavyx, you (“Client”, “Customer”, “User” or “you”) agree to be bound by these Terms.',
        ),
        p(
          'If you do not agree with these Terms, you should discontinue using our website and services.',
        ),
      ],
    },
    {
      heading: 'About Qavyx',
      blocks: [
        p(
          'Qavyx is a digital growth and business solutions agency providing services including:',
        ),
        ul(
          'Digital marketing and brand development.',
          'Social media management and marketing.',
          'Website design and development.',
          'Search Engine Optimisation (SEO).',
          'WhatsApp automation and integration.',
          'AI-powered business solutions.',
          'Digital consultancy and customised growth solutions.',
        ),
        p(
          'The specific services, scope, deliverables, timelines and commercial conditions shall be determined by the applicable quotation, proposal or service agreement.',
        ),
      ],
    },
    {
      heading: 'Eligibility',
      blocks: [
        p('By engaging with Qavyx, you represent that:'),
        ul(
          'You are legally competent to enter into a binding agreement.',
          'You are authorised to represent the business or organisation on whose behalf you engage our services.',
          'The information you provide is accurate and complete.',
          'Your use of our services does not violate applicable laws or third-party rights.',
        ),
      ],
    },
    {
      heading: 'Service Engagement and Scope',
      blocks: [
        p('All projects shall be governed by the agreed scope of work.'),
        p('The applicable proposal or service agreement may specify:'),
        ul(
          'Nature and description of services.',
          'Deliverables and project milestones.',
          'Project commencement and completion dates.',
          'Number of revisions.',
          'Client responsibilities.',
          'Fees and payment schedules.',
          'Additional terms applicable to the project.',
        ),
        p(
          'Any work requested outside the agreed scope may require additional fees, revised timelines or a separate written agreement.',
        ),
      ],
    },
    {
      heading: 'Client Responsibilities',
      blocks: [
        p('The Client agrees to:'),
        ol(
          'Provide accurate information, content, documents and project requirements.',
          'Provide necessary access to websites, social media accounts, advertising accounts and other platforms.',
          'Ensure that all materials supplied to Qavyx are lawfully owned, licensed or authorised for use.',
          'Review and approve content, designs, advertisements and other deliverables within agreed timelines.',
          'Make payments in accordance with the agreed payment schedule.',
          'Obtain necessary permissions, licences and consents for personal data, images, contact lists and other materials provided to Qavyx.',
          'Comply with applicable advertising, consumer protection, privacy, intellectual property and other relevant laws.',
        ),
        p(
          'The Client shall remain responsible for the accuracy and legality of its products, services, claims, offers and business representations.',
        ),
      ],
    },
    {
      heading: 'Fees and Payment Terms',
      blocks: [
        p(
          'All service fees shall be communicated through a quotation, invoice, proposal or written agreement.',
        ),
        p('Unless otherwise agreed:'),
        ul(
          'Payments shall be made according to the agreed payment schedule.',
          'Advance payments, if applicable, shall be paid before commencement of work.',
          'Applicable taxes and statutory charges shall be payable in addition to the quoted fees unless expressly included.',
          'Third-party costs, including advertising expenditure, software subscriptions, hosting, domains and platform charges, shall be borne by the Client unless otherwise agreed.',
          'Delayed payments may result in suspension or postponement of services after reasonable notice.',
        ),
        p(
          'Qavyx reserves the right to withhold final deliverables or suspend ongoing services in cases of material payment default, subject to the applicable agreement and law.',
        ),
      ],
    },
    {
      heading: 'Project Timelines and Delays',
      blocks: [
        p(
          'Project timelines shall be based on the agreed scope and availability of required information, approvals and resources.',
        ),
        p('Qavyx shall not be responsible for delays caused by:'),
        ul(
          'Late client approvals or feedback.',
          'Incomplete or inaccurate information.',
          'Delayed payments.',
          'Third-party platform restrictions or outages.',
          'Events beyond Qavyx’s reasonable control.',
        ),
        p(
          'Any material change to the project timeline shall be communicated to the Client.',
        ),
      ],
    },
    {
      heading: 'Revisions and Changes',
      blocks: [
        p(
          'The number of revisions included in a project shall be specified in the relevant proposal or agreement.',
        ),
        p(
          'Additional revisions, substantial design changes, new features or modifications beyond the approved scope may attract additional charges.',
        ),
      ],
    },
    {
      heading: 'Digital Marketing and Performance Disclaimer',
      blocks: [
        p(
          'Qavyx aims to provide professional digital marketing and business growth solutions.',
        ),
        p('However, Qavyx does not guarantee:'),
        ul(
          'A specific number of leads or customers.',
          'A fixed increase in sales or revenue.',
          'Specific search engine rankings.',
          'Guaranteed social media followers, engagement or reach.',
          'Guaranteed advertising conversions or return on investment.',
          'Approval of advertisements or accounts by third-party platforms.',
        ),
        p(
          'Marketing results depend on several factors, including competition, market conditions, advertising budgets, audience behaviour, platform algorithms, product quality and client participation.',
        ),
        p(
          'Any projections or estimates are indicative and shall not constitute a guarantee of commercial results.',
        ),
      ],
    },
    {
      heading: 'Third-Party Platforms',
      blocks: [
        p(
          'Our services may rely on external platforms such as Meta, Instagram, Facebook, Google, WhatsApp, hosting providers, payment gateways and other third-party technology providers.',
        ),
        p('Qavyx shall not be responsible for:'),
        ul(
          'Changes to third-party platform policies.',
          'Account suspensions or restrictions imposed by platforms.',
          'Algorithm changes.',
          'Platform outages or technical failures.',
          'Changes in API access or service availability.',
          'Third-party actions affecting campaign performance.',
        ),
        p(
          'The Client remains responsible for complying with the terms and policies of platforms used for its business.',
        ),
      ],
    },
    {
      heading: 'Intellectual Property Rights',
      blocks: [
        h3('A. Qavyx Intellectual Property'),
        p(
          'All pre-existing materials, proprietary methods, templates, internal systems, software, tools, frameworks, branding elements and know-how developed or owned by Qavyx shall remain the intellectual property of Qavyx unless otherwise agreed in writing.',
        ),
        h3('B. Client Materials'),
        p(
          'The Client retains ownership of materials supplied to Qavyx, including logos, trademarks, photographs, documents, business information and other content.',
        ),
        p(
          'The Client grants Qavyx a limited, non-exclusive licence to use such materials solely for performing the agreed services.',
        ),
        h3('C. Project Deliverables'),
        p(
          'Ownership and permitted usage rights in final project deliverables shall be governed by the applicable proposal or agreement.',
        ),
        p(
          'Unless otherwise agreed, transfer of ownership or grant of usage rights in custom deliverables shall take effect upon receipt of all outstanding payments.',
        ),
        p(
          'Third-party assets, fonts, stock images, plugins and software remain subject to their respective licences.',
        ),
      ],
    },
    {
      heading: 'Confidentiality',
      blocks: [
        p(
          'Both parties agree to maintain the confidentiality of non-public business, technical, financial, commercial and personal information received during the engagement.',
        ),
        p('Confidential information shall not be disclosed to unauthorised third parties except:'),
        ul(
          'With prior written permission.',
          'Where disclosure is necessary for performing the agreed services.',
          'Where disclosure is required by applicable law or a competent authority.',
          'Where the information is already publicly available through no breach of confidentiality.',
        ),
        p('These obligations shall survive termination of the service relationship.'),
      ],
    },
    {
      heading: 'Data Protection and Privacy',
      blocks: [
        p('Both parties agree to comply with applicable data protection and privacy laws.'),
        p(
          'The Client shall ensure that it has the necessary legal rights, permissions and consents to share personal information, marketing databases, customer lists and other data with Qavyx for the agreed services.',
        ),
        p(
          'Qavyx shall process such information in accordance with its Privacy Policy and applicable contractual obligations.',
        ),
        p('Where required, the parties may execute a separate Data Processing Agreement (DPA).'),
      ],
    },
    {
      heading: 'AI-Powered Services',
      blocks: [
        p(
          'Qavyx may use artificial intelligence tools and automated technologies to provide certain services, including content generation, workflow automation, customer communication and business solutions.',
        ),
        p('The Client acknowledges that:'),
        ul(
          'AI-generated outputs may require human review and verification.',
          'AI systems may produce inaccurate, incomplete or unsuitable information.',
          'Outputs should not be treated as professional legal, medical, financial or other regulated advice.',
          'Confidential or personal information shall not be submitted to third-party AI systems except as authorised and subject to appropriate safeguards.',
        ),
        p(
          'Qavyx shall not knowingly use AI tools in a manner that violates applicable law or agreed confidentiality obligations.',
        ),
      ],
    },
    {
      heading: 'Prohibited Use',
      blocks: [
        p('Users and Clients shall not:'),
        ul(
          'Use Qavyx’s website or services for unlawful activities.',
          'Infringe intellectual property or other legal rights.',
          'Distribute malware, malicious code or harmful content.',
          'Attempt unauthorised access to Qavyx’s systems or accounts.',
          'Misrepresent their identity or business.',
          'Provide fraudulent, misleading or unlawful advertising materials.',
          'Use our services to send unsolicited or unlawful communications.',
          'Interfere with the security or operation of our website or services.',
        ),
        p(
          'Qavyx reserves the right to suspend or terminate services where prohibited activities are reasonably identified, subject to applicable law.',
        ),
      ],
    },
    {
      heading: 'Cancellation and Termination',
      blocks: [
        p(
          'Either party may terminate an ongoing service engagement in accordance with the applicable service agreement.',
        ),
        p('Where no separate termination provision exists:'),
        ul(
          'Either party may request termination by providing written notice.',
          'Fees for services already performed and approved expenses shall remain payable.',
          'Advance payments shall be adjusted against work performed and non-cancellable commitments.',
          'Refunds, if any, shall be determined according to the applicable agreement and law.',
          'Qavyx may suspend or terminate services for material breach, non-payment, unlawful instructions or misuse of services, subject to reasonable notice where appropriate.',
        ),
        p('Termination shall not affect rights and obligations accrued before the termination date.'),
      ],
    },
    {
      heading: 'Limitation of Liability',
      blocks: [
        p(
          'To the maximum extent permitted by applicable law, Qavyx shall not be liable for indirect, incidental, special or consequential losses, including loss of profits, business opportunities, anticipated savings, reputation or data.',
        ),
        p(
          'Qavyx’s aggregate liability arising from a particular service engagement shall not exceed the fees actually paid by the Client for the specific services giving rise to the claim during the three months preceding the event giving rise to the claim.',
        ),
        p(
          'This limitation shall not apply to liabilities that cannot legally be excluded or limited under applicable law, including liability arising from fraud or wilful misconduct.',
        ),
      ],
    },
    {
      heading: 'Indemnification',
      blocks: [
        p(
          'The Client agrees to indemnify and hold Qavyx, its directors, employees and authorised representatives harmless from third-party claims, losses, damages and reasonable legal expenses arising from:',
        ),
        ul(
          'Unlawful or misleading content supplied by the Client.',
          'Infringement of third-party intellectual property rights by Client-provided materials.',
          'Unlawful use of customer databases or personal information supplied by the Client.',
          'The Client’s breach of applicable law.',
          'The Client’s material breach of these Terms.',
        ),
        p('This clause shall operate only to the extent permitted by applicable law.'),
      ],
    },
    {
      heading: 'Force Majeure',
      blocks: [
        p(
          'Neither party shall be liable for failure or delay in performing obligations caused by circumstances beyond its reasonable control, including natural disasters, governmental restrictions, internet failures, cyber incidents, war, civil disturbances, widespread infrastructure failures or third-party platform disruptions.',
        ),
        p(
          'The affected party shall notify the other party within a reasonable time and take reasonable steps to minimise the impact.',
        ),
      ],
    },
    {
      heading: 'Website Content and Availability',
      blocks: [
        p('Qavyx endeavours to maintain accurate and updated information on its website.'),
        p('However, website content may be modified, updated or removed without prior notice.'),
        p(
          'We do not warrant uninterrupted website availability or that the website will be free from all errors or technical interruptions.',
        ),
      ],
    },
    {
      heading: 'Amendments to Terms',
      blocks: [
        p('Qavyx reserves the right to amend these Terms from time to time.'),
        p('Revised Terms shall be published on the official website with an updated effective date.'),
        p(
          'Continued use of the website after publication of revised Terms shall constitute acceptance of those revisions to the extent permitted by applicable law. Material changes to an existing paid service engagement shall be subject to the applicable agreement and law.',
        ),
      ],
    },
    {
      heading: 'Dispute Resolution',
      blocks: [
        p(
          'The parties shall endeavour to resolve disputes arising from these Terms or the provision of services through good-faith discussions and mutual negotiations.',
        ),
        p(
          'Where an amicable resolution is not possible, either party may pursue remedies available under applicable law.',
        ),
        p(
          'Nothing in this clause prevents either party from approaching a competent court or authority for urgent legal relief.',
        ),
      ],
    },
    {
      heading: 'Governing Law and Jurisdiction',
      blocks: [
        p('These Terms shall be governed by and interpreted in accordance with the laws of India.'),
        // TODO(client): replace the bracketed placeholder with the agreed
        // city and state before launch — it is verbatim from the supplied text.
        p(
          'Subject to applicable law, the courts having competent jurisdiction at [Insert Agreed City, State, India] shall have jurisdiction over disputes arising from these Terms.',
        ),
      ],
    },
    {
      heading: 'Severability',
      blocks: [
        p(
          'If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall continue to remain effective to the maximum extent permitted by law.',
        ),
      ],
    },
    {
      heading: 'Entire Agreement',
      blocks: [
        p(
          'These Terms, together with the applicable quotation, proposal, service agreement, Privacy Policy and any additional written agreements, constitute the understanding between Qavyx and the Client regarding the relevant services.',
        ),
        p(
          'In case of inconsistency, the specific signed service agreement shall prevail over these general Terms to the extent of such inconsistency.',
        ),
      ],
    },
    {
      heading: 'Contact Information',
      blocks: [
        p(
          'For questions, complaints or clarification regarding these Terms, please contact:',
        ),
        p(
          'Qavyx Digital Marketing Services\nWebsite: https://qavyx.com\nEmail: {email}\nAddress: Noble Arcade Tower, Sub Treasury Rd Caltex - Kannur 670002',
        ),
        p('End of Terms of Service.'),
      ],
    },
  ],
};

export const LEGAL_PAGES: readonly LegalPage[] = [
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
] as const;

/**
 * Lookup by slug, for the two route files.
 *
 * Throws rather than returning `undefined`, for the same reason
 * `pillarBySlug` does: the only caller is a route file naming its own slug as a
 * literal, so a miss means a route and its content have been renamed apart.
 */
export function legalPageBySlug(slug: string): LegalPage {
  const page = LEGAL_PAGES.find((candidate) => candidate.slug === slug);
  if (!page) throw new Error(`No legal page for slug "${slug}"`);
  return page;
}
