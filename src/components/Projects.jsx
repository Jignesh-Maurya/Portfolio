import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "FitWave",
    category: "Fitness Guide Web Application",
    desc: "A web-based platform designed to help users improve their fitness by providing structured workout guides and exercise instructions. Features an administrative panel for managing fitness content.",
    image: "/fitwave.png",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    demo: "https://fitwave.infinityfree.me",
    github: "#"
  },
  {
    title: "AppMitra",
    category: "Application Guide Platform",
    desc: "A platform designed to help users understand and use different applications easily. Provides step-by-step guides and tutorials for various apps. The admin panel allows adding new apps along with instructions.",
    image: "/appmitra.png",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    demo: "https://appmitra.infinityfreeapp.com",
    github: "#"
  }
];

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 flex items-center gap-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">02.</span>
            Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-purple-500/50 transition-all duration-500"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-8 relative z-20 bg-gradient-to-t from-black via-black/90 to-transparent -mt-20">
                <span className="text-cyan-400 font-mono text-sm font-semibold tracking-wider uppercase mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-cyan-400 transition-colors">
                    <Github size={18} /> Code
                  </a>
                  <a href={project.demo} className="flex items-center gap-2 text-sm font-medium hover:text-purple-400 transition-colors ml-auto">
                    Live Demo <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex py-3 px-8 text-sm font-semibold tracking-widest text-white border border-white/20 hover:border-cyan-400 items-center justify-center rounded-full glass hover:bg-cyan-400/10 transition-all duration-300">
            VIEW FULL ARCHIVE
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
