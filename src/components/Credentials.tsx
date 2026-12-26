import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, type ProjectId } from '../data/portfolio';
import { SkillArsenal } from './SkillArsenal';

interface CredentialsProps {
  onOpenProject: (id: ProjectId) => void;
}

export function Credentials({ onOpenProject }: CredentialsProps) {
  return (
    <section
      id="credentials"
      aria-labelledby="skills-title"
      className="editorial-wrap scroll-mt-24 border-t border-[#cfc2b5] py-14 lg:py-20"
    >
      {/* Interactive Chessboard-Themed Technical Skills Arsenal */}
      <SkillArsenal onOpenProject={onOpenProject} />

      {/* Education + Certifications Split */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-10">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="border border-[#cfc2b5] bg-[#f8f4ec] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-[#772d3e]">
            <GraduationCap size={18} aria-hidden="true" />
            <h2 className="eyebrow">Education</h2>
          </div>

          <div className="mt-5 border-t border-[#cfc2b5] pt-6">
            <p className="font-mono text-[0.78rem] text-[#772d3e]">{PROFILE.education.period}</p>
            <h3 className="mt-2 font-serif text-[1.78rem] font-normal leading-[1.14] tracking-[-0.03em] text-[#251b1c]">
              {PROFILE.education.institution}
            </h3>
            <p className="mt-2 text-[0.98rem] text-[#3a2d2e]">{PROFILE.education.degree}</p>
            <p className="mt-5 inline-flex items-center gap-2 border border-[#772d3e]/40 bg-[#f4efe6] px-3 py-1.5 font-mono text-[0.84rem] font-medium text-[#251b1c]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#772d3e]" aria-hidden="true" />
              CGPA: {PROFILE.education.cgpa}
            </p>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="border border-[#cfc2b5] bg-[#f8f4ec] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-[#772d3e]">
            <Award size={18} aria-hidden="true" />
            <h2 className="eyebrow">Certifications</h2>
          </div>

          <ul className="mt-5 list-none divide-y divide-[#cfc2b5] border-t border-[#cfc2b5] p-0">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="py-3.5 first:pt-4 last:pb-0">
                <p className="font-serif text-[1.1rem] leading-[1.3] text-[#251b1c]">
                  {cert.title}
                </p>
                <p className="mt-1 font-mono text-[0.72rem] tracking-[0.06em] text-[#5d4f4c] uppercase">
                  {cert.issuer} · {cert.type}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
