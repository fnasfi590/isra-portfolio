import { SKILLS } from '../data';
import { motion } from 'motion/react';

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 bg-dark-800/50 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">Technologies</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-4">Core Skills</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">Technologies and tools I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, catIdx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="glass-panel p-6 rounded-3xl"
            >
              <h3 className="text-lg font-medium capitalize mb-6 text-white border-b border-white/10 pb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.filter(s => s.category === category).map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-dark-900 border border-white/5 rounded-full text-sm text-gray-300 hover:border-primary-500/50 hover:text-white transition-colors"
                  >
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
