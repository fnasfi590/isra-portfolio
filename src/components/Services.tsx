import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { Layout, Smartphone, PieChart, Database, Palette, Monitor } from 'lucide-react';

const iconMap = {
  'layout': <Layout className="w-8 h-8" />,
  'smartphone': <Smartphone className="w-8 h-8" />,
  'pie-chart': <PieChart className="w-8 h-8" />,
  'database': <Database className="w-8 h-8" />,
  'palette': <Palette className="w-8 h-8" />,
  'monitor': <Monitor className="w-8 h-8" />
};

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">Services</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">What I Do Best</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group glass-panel p-8 rounded-3xl hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-transparent to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-colors duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/5 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {iconMap[service.icon as keyof typeof iconMap]}
                </div>
                <h4 className="text-xl font-display font-medium text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                  {service.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
