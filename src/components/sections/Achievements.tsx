import { motion } from "framer-motion";
import { Trophy, BrainCircuit, Code2, Star } from "lucide-react";

const credentials = [
  { icon: Trophy, title: "Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
  { icon: BrainCircuit, title: "Artificial Intelligence and Machine Learning", issuer: "MP Online Virtual Internship Program" },
  { icon: Code2, title: "Advanced Software Development", issuer: "MP Online Virtual Internship Program" },
  { icon: Star, title: "Elite Certificate: Artificial Intelligence and Machine Learning", issuer: "NPTEL" },
];

export const Achievements = () => {
  return (
    <section className="relative py-20 overflow-hidden" id="achievements">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10">CERTIFICATIONS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {credentials.map((credential, i) => (
            <motion.div
              key={credential.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group"
            >
              <div className="p-4 bg-[var(--secondary-bg)] rounded-full mb-4 text-[var(--text-secondary)] group-hover:text-[var(--primary-accent)] group-hover:shadow-[0_0_15px_rgba(0,245,160,0.3)] transition-all duration-300">
                <credential.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-2">{credential.title}</h3>
              <div className="font-mono text-xs text-[var(--text-secondary)] tracking-wider">
                {credential.issuer}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
