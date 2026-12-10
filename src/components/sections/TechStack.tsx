import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Server, Database as DatabaseIcon, Code, Wrench } from "lucide-react";

const categories = [
  { id: "languages", title: "Languages", icon: Code, techs: ["Python", "Java", "JavaScript", "TypeScript", "C++"] },
  { id: "frontend", title: "Frontend", icon: Cpu, techs: ["React.js", "Next.js", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"] },
  { id: "backend", title: "Backend & APIs", icon: Server, techs: ["Node.js", "Express.js", "Flask", "REST APIs", "API Testing", "JWT Authentication", "MVC"] },
  { id: "database", title: "Databases", icon: DatabaseIcon, techs: ["MySQL (SQL)", "MongoDB", "Mongoose"] },
  { id: "cloud", title: "Cloud & DevOps", icon: Wrench, techs: ["Microsoft Azure", "AWS (EC2, S3, IAM, VPC)", "Docker", "Kubernetes", "Terraform", "Ansible", "GitHub Actions", "Git", "Linux"] },
  { id: "ml", title: "Machine Learning", icon: Code, techs: ["TensorFlow", "Keras", "NumPy", "Pandas", "scikit-learn"] },
];

export const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  return (
    <section className="relative py-32 overflow-hidden" id="tech-stack">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
              <Cpu className="text-[var(--primary-accent)]" />
              <h2 className="text-3xl md:text-5xl font-display font-bold">TECH_STACK</h2>
            </motion.div>
            <div className="h-px w-full max-w-xs bg-gradient-to-r from-[var(--primary-accent)] to-transparent opacity-50" />
          </div>
          <p className="text-[var(--text-secondary)] font-mono text-sm">
            Explore the languages, frameworks, and tools I use.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Categories Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                type="button"
                aria-pressed={activeCategory === cat.id}
                aria-controls="tech-details"
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (window.innerWidth < 1024) {
                    setTimeout(() => {
                      document.getElementById('tech-details')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 100);
                  }
                }}
                className={`relative p-4 rounded-xl flex items-center gap-4 text-left transition-all duration-300 overflow-hidden ${
                  activeCategory === cat.id
                    ? "glass border-[var(--primary-accent)] shadow-[0_0_20px_rgba(0,245,160,0.15)]"
                    : "glass border-transparent hover:border-white/10"
                }`}
              >
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="active-category-bg"
                    className="absolute inset-0 bg-gradient-to-r from-[var(--primary-accent)]/10 to-transparent"
                  />
                )}
                <cat.icon className={`relative z-10 ${activeCategory === cat.id ? "text-[var(--primary-accent)]" : "text-[var(--text-secondary)]"}`} />
                <span className={`relative z-10 font-display font-medium ${activeCategory === cat.id ? "text-[var(--primary-accent)]" : "text-[var(--text-primary)]"}`}>
                  {cat.title}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Tech Details */}
          <div id="tech-details" aria-live="polite" className="lg:col-span-8 relative scroll-mt-24">
            <AnimatePresence mode="wait">
              {categories.map(
                (cat) =>
                  activeCategory === cat.id && (
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
                    >
                      {cat.techs.map((tech) => (
                        <div key={tech} className="glass p-5 rounded-2xl flex items-center gap-3 hover:border-[var(--primary-accent)]/50 transition-colors duration-300">
                          <span className="w-2 h-2 shrink-0 rounded-full bg-[var(--primary-accent)]" aria-hidden="true" />
                          <h3 className="font-display text-lg text-[var(--text-primary)]">{tech}</h3>
                        </div>
                      ))}
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
