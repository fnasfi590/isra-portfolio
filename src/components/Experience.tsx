import { motion } from 'motion/react';
import { EXPERIENCES } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">Experience</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-4">Journey</h3>
          <p className="text-gray-400">My professional path and work history</p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-1/2">
          {EXPERIENCES.map((exp, i) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="mb-12 relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute w-4 h-4 rounded-full bg-dark-900 border-2 border-primary-500 left-0 -translate-x-[21px] top-1.5" />
              <div className="md:hidden absolute w-4 h-4 rounded-full bg-dark-900 border-2 border-primary-500 left-0 -translate-x-[9px] top-1.5" />
              
              <div className="md:ml-12 glass-panel p-6 md:p-8 rounded-3xl hover:border-primary-500/30 transition-colors duration-300 relative group">
                 <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 to-transparent group-hover:from-primary-500/5 transition-colors duration-300 rounded-3xl" />
                 
                 <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h4 className="text-xl font-medium text-white">{exp.role}</h4>
                      <div className="text-primary-400 font-medium">{exp.company}</div>
                    </div>
                    <div className="px-4 py-1 rounded-full bg-white/5 text-sm text-gray-300 w-fit">
                      {exp.duration}
                    </div>
                 </div>
                 
                 <p className="text-gray-400 relative z-10">
                   {exp.description}
                 </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
