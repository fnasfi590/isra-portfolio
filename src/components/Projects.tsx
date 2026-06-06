import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { PROJECTS } from '../data';
import { ExternalLink, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-dark-800/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-lg font-semibold uppercase tracking-widest text-gray-400 mb-2">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Featured Projects</h3>
          </div>
          <button className="text-[10px] text-gray-500 bg-white/5 px-3 py-2 rounded font-bold tracking-widest uppercase hover:bg-white/10 transition-colors">
            See All Projects
          </button>
        </div>

        <div className="space-y-32">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  });
  
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      ref={ref}
      style={{ scale, opacity }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
    >
      <div className="w-full lg:w-3/5 group relative">
        <div className="absolute inset-0 bg-primary-500/20 blur-3xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative rounded-[2rem] overflow-hidden glass-panel border border-white/10 p-2 transform group-hover:-translate-y-2 group-hover:scale-[1.02] transition-all duration-500">
          <div className="relative aspect-[16/10] rounded-[1.5rem] overflow-hidden bg-dark-800">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-dark-900/10 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-2/5 space-y-6">
        <div className="text-primary-400 font-bold text-xs tracking-widest uppercase mb-1">0{index + 1} PROJECT</div>
        <h4 className="text-3xl md:text-4xl font-display font-bold text-white group-hover:text-primary-300 transition-colors">
          {project.title}
        </h4>
        <p className="text-gray-400 text-lg leading-relaxed glass-panel p-6 rounded-2xl hidden md:block">
          {project.description}
        </p>
        <p className="text-gray-400 text-lg leading-relaxed md:hidden">
          {project.description}
        </p>
        
        <ul className="flex flex-wrap gap-3 font-mono text-xs text-gray-300 pt-2">
          {project.technologies.map((tech: string) => (
            <li key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 pt-4">
          <a href={project.demoUrl} className="flex items-center gap-2 px-6 py-3 bg-dark-900 border border-white/10 text-white rounded-full text-sm font-medium hover:bg-white/5 transition-colors">
            <ExternalLink className="w-4 h-4" /> View Details
          </a>
          <Link to="/videos" className="flex items-center gap-2 px-6 py-3 bg-dark-900 border border-white/10 text-white rounded-full text-sm font-medium hover:bg-white/5 transition-colors">
            <Play className="w-4 h-4" /> View Video
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
