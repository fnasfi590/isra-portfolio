import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-600/10 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] right-[0%] w-[350px] h-[350px] bg-accent-600/10 blur-[100px] rounded-full animate-pulse delay-1000 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center md:text-left flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-stroke border-white/10 text-sm font-mono text-primary-400 tracking-tighter uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-400 animate-ping absolute"></span>
            <span className="w-2 h-2 rounded-full bg-primary-400 relative"></span>
            Available for Projects
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-4">
            Isra <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400 italic">Khalfa</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-white font-medium mb-4">Digital Marketing & Creative Communication Specialist</h2>

          <p className="text-lg text-gray-400 max-w-xl font-light leading-relaxed mb-6">
            Creative and passionate digital marketing specialist focused on building engaging brand experiences, social media campaigns, and innovative communication strategies for modern businesses.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center group"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-3 glass-panel text-white rounded-full font-bold hover:bg-white/10 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Contact Me
            </motion.a>
          </div>
          
          <div className="flex items-center justify-center md:justify-start gap-6 pt-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
            <a href="#" className="hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg></a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex-1 hidden lg:flex justify-center relative"
        >
          {/* Abstract heroic visual instead of a simple image */}
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 via-transparent to-transparent opacity-50 rounded-[32px] border border-white/10" />
            <motion.div 
              animate={{ 
                rotateY: [0, 10, -10, 0],
                rotateX: [0, -10, 10, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-lg border border-white/10 rounded-[32px] overflow-hidden p-2"
            >
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2400&auto=format&fit=crop" 
                className="w-full h-full object-cover rounded-[1.5rem] opacity-80"
                alt="Abstract art"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900/80 rounded-[1.5rem]" />
              
              <div className="absolute bottom-6 left-6 right-6 glass-panel rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-white">Available for Work</div>
                  <div className="text-xs text-gray-400 mt-1">Ready to build your idea</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-400">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
