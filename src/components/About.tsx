import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Megaphone, MessageSquareText, TrendingUp } from 'lucide-react';

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div style={{ opacity }} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/30 to-accent-500/30 blur-2xl rounded-[3rem] opacity-50" />
             <div className="relative glass-panel rounded-[2rem] p-3 aspect-square max-w-md mx-auto lg:mx-0 overflow-hidden">
                <img 
                  src="/isra pic .jpeg" 
                  alt="Isra Khalfa"
                  className="w-full h-full object-cover rounded-[1.5rem] transition-all duration-700 hover:scale-105"
                />
             </div>
             
             {/* Floating Badge */}
             <motion.div 
               style={{ y }}
               className="absolute -right-6 bottom-12 glass-panel px-6 py-4 rounded-2xl hidden md:flex items-center gap-4"
             >
                <div className="text-4xl font-display font-bold text-gradient">3+</div>
                <div className="text-sm text-gray-400 font-medium leading-tight">Years of<br/>Experience</div>
             </motion.div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">About Me</h2>
              <h3 className="text-3xl md:text-5xl font-display font-bold">Connecting brands with <span className="text-gray-500">audiences</span> through <span className="text-white">innovation</span>.</h3>
            </div>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Isra Khalfa is a creative marketing and communication specialist passionate about digital branding, social media strategy, and modern customer engagement.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              With experience in promotional campaigns, content creation, and brand innovation projects, she combines creativity with strategic thinking to help businesses strengthen their online presence and connect with their audiences effectively.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              She specializes in bilingual communication (Arabic & French), social media storytelling, campaign development, and modern digital experiences.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {[
                { icon: <TrendingUp className="w-6 h-6 text-primary-400" />, title: "Digital Marketing", desc: "Campaigns & Growth" },
                { icon: <MessageSquareText className="w-6 h-6 text-accent-400" />, title: "Communication", desc: "Bilingual Storytelling" },
                { icon: <Megaphone className="w-6 h-6 text-purple-400" />, title: "Advertising", desc: "Social Media Ads" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                  <div className="p-3 bg-dark-800 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
