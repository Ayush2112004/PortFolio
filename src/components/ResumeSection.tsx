import { Download, ExternalLink } from 'lucide-react';
import { RESUME_CONFIG } from '../data/portfolio';

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-title"
      className="editorial-wrap scroll-mt-24 border-t border-[#cfc2b5] py-12 lg:py-16"
    >
      <div className="flex flex-wrap items-center justify-between gap-6 border border-[#cfc2b5] bg-[#f8f4ec] px-6 py-7 sm:px-9 sm:py-8">
        <div>
          <p className="eyebrow text-[#772d3e]">Curriculum vitae</p>
          <h2
            id="resume-title"
            className="mt-1.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[#251b1c]"
          >
            Résumé
          </h2>
          <p className="mt-2 max-w-[46ch] text-[0.94rem] text-[#5d4f4c]">
            Download a copy of my résumé in PDF format covering education, skills, projects, and
            certifications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={RESUME_CONFIG.filePath}
            download={RESUME_CONFIG.downloadName}
            className="inline-flex items-center gap-2 bg-[#772d3e] px-5 py-3 text-[0.92rem] font-semibold text-[#fff2dd] no-underline transition-colors hover:bg-[#5a2030]"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Résumé</span>
          </a>

          <a
            href={RESUME_CONFIG.filePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#b9a899] bg-transparent px-4 py-3 text-[0.88rem] font-semibold text-[#251b1c] no-underline transition-colors hover:border-[#772d3e] hover:text-[#772d3e]"
          >
            <span>Open PDF</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
