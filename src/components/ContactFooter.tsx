import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="editorial-wrap scroll-mt-24 border-t border-[#cfc2b5] py-14 lg:py-20"
      >
        <div className="wine-panel p-7 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <div>
              <p className="eyebrow text-[#e9ba93]">Contact</p>
              <h2
                id="contact-title"
                className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.3rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[#fff2dd]"
              >
                Your move.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.62] text-[#f3e0d5]">
                Open to conversations about software engineering internships, full-stack systems,
                deployment workflows, and applied machine learning.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[#f4efe6] px-5 py-3 text-[0.92rem] font-semibold text-[#251b1c] no-underline transition-colors hover:bg-[#e9ba93]"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-[#e9ba93]/50 bg-transparent px-4 py-3 text-[0.86rem] font-semibold text-[#fff2dd] transition-colors hover:border-[#fff2dd] hover:bg-[#fff2dd]/10"
                >
                  {copied ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#e9ba93]/25 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="eyebrow text-[#e9ba93]">Profiles</p>
              <ul className="list-none space-y-3 p-0">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-[#e9ba93]/25 pb-2.5 text-[1rem] text-[#fff2dd] no-underline transition-colors hover:border-[#e9ba93] hover:text-[#e9ba93]"
                  >
                    <span className="font-serif text-[1.35rem]">GitHub</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.78rem]">
                      @{PROFILE.githubHandle}
                      <ExternalLink size={13} aria-hidden="true" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-[#e9ba93]/25 pb-2.5 text-[1rem] text-[#fff2dd] no-underline transition-colors hover:border-[#e9ba93] hover:text-[#e9ba93]"
                  >
                    <span className="font-serif text-[1.35rem]">LinkedIn</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.78rem]">
                      Connect
                      <ExternalLink size={13} aria-hidden="true" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="editorial-wrap border-t border-[#cfc2b5] py-10 text-[0.86rem] text-[#5d4f4c]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#351d29] font-serif text-base text-[#fff2dd]"
              >
                ♞
              </span>
              <span className="font-serif text-[1.2rem] font-semibold text-[#251b1c]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2.5 max-w-[30ch] text-[0.84rem] leading-[1.55]">
              {PROFILE.role} · {PROFILE.education.institution} ({PROFILE.education.period}).
            </p>
          </div>

          <div>
            <p className="eyebrow text-[#772d3e]">Sections</p>
            <ul className="mt-3 grid grid-cols-2 list-none gap-y-2 p-0 text-[0.85rem]">
              <li><a href="#board-section" className="no-underline hover:text-[#772d3e]">Skill board</a></li>
              <li><a href="#process" className="no-underline hover:text-[#772d3e]">Process</a></li>
              <li><a href="#projects" className="no-underline hover:text-[#772d3e]">Projects</a></li>
              <li><a href="#about" className="no-underline hover:text-[#772d3e]">About</a></li>
              <li><a href="#credentials" className="no-underline hover:text-[#772d3e]">Skills</a></li>
              <li><a href="#resume" className="no-underline hover:text-[#772d3e]">Résumé</a></li>
            </ul>
          </div>

          <div className="sm:text-right">
            <p className="eyebrow text-[#772d3e]">Connect</p>
            <ul className="mt-3 list-none space-y-2 p-0 text-[0.85rem]">
              <li><a href={`mailto:${PROFILE.email}`} className="no-underline hover:text-[#772d3e]">{PROFILE.email}</a></li>
              <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#772d3e]">GitHub</a></li>
              <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#772d3e]">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#cfc2b5]/70 pt-5 text-[0.82rem]">
          <span>Every piece has a purpose.</span>
          <a href="#top" className="font-medium text-[#772d3e] no-underline hover:underline">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
