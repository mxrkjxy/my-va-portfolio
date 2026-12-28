import { useState } from 'react';
import { CONTACT_CONTENT } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { info, labels } = CONTACT_CONTENT;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 md:scroll-mt-20 py-section-sm lg:py-section-lg bg-plum-ink text-white"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-accent">
              {CONTACT_CONTENT.kicker}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              {CONTACT_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            {CONTACT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-body-lg text-on-plum-muted text-pretty">
                {paragraph}
              </p>
            ))}
            <p className="font-body text-body-md text-white">{CONTACT_CONTENT.closingLine}</p>
          </div>

          <div>
            <a
              href={`mailto:${info.email}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-[#ffeed9] hover:text-[#422c00] active:bg-[#ffeed9] active:text-[#422c00] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum-ink"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>{CONTACT_CONTENT.ctaLabel}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-deep-plum border border-deep-plum rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-accent pb-gutter-xs border-b border-plum-ink dark:border-primary">
              {CONTACT_CONTENT.detailsHeading}
            </h3>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    alternate_email
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    {labels.email}
                  </dt>
                  <dd className="font-body text-body-md text-white flex flex-wrap items-center gap-1.5">
                    <a
                      href={`mailto:${info.email}`}
                      className="hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {info.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? labels.emailCopied : labels.copyEmail}
                      title={copied ? labels.emailCopiedTitle : labels.copyEmail}
                      className="relative inline-flex items-center justify-center w-6 h-6 rounded text-on-plum-muted hover:text-accent hover:bg-plum-ink/60 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent before:absolute before:-inset-2 before:content-['']"
                    >
                      <span
                        className="material-symbols-outlined text-[16px] leading-none"
                        aria-hidden="true"
                      >
                        {copied ? 'check' : 'content_copy'}
                      </span>
                    </button>
                    <span role="status" aria-live="polite" className="sr-only">
                      {copied ? labels.emailCopied : ''}
                    </span>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    {labels.linkedin}
                  </dt>
                  <dd className="font-body text-body-md text-white">
                    <a
                      href={info.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {info.linkedinLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    {labels.location}
                  </dt>
                  <dd className="font-body text-body-md text-white">{info.location}</dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    laptop_mac
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    {labels.arrangement}
                  </dt>
                  <dd className="font-body text-body-md text-white">{info.arrangement}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
