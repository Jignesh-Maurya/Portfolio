import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileCode, Terminal } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          {/* Left / Text Content */}
          <div className="md:w-1/2">
            <div className="flex flex-col xl:flex-row items-start xl:items-center gap-6 mb-6">
              <div id="about-img-target" className="w-[120px] h-[120px] rounded-full shrink-0 relative opacity-0">
                 {/* The 3D scrolling image from the Hero section will land here */}
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-black flex items-center gap-4">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">01.</span>
                  About Me
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mt-4"></div>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I am a BSc IT student and web developer based in Mumbai. I first got into web development by writing basic HTML pages, and since then I've been focusing on how to build responsive, cleanly structured web applications.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I enjoy organizing code logically and ensuring interfaces are easy to navigate. I have worked on projects like DigiShop, FitWave, and AppMitra, where I used JavaScript, PHP, MySQL, and React to connect user interfaces with database operations.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              I spend my free time exploring web technologies, learning layout design, and writing down notes on coding challenges I solve. I believe that writing straightforward, maintainable code is the key to building software that works well in the long run.
            </p>
          </div>

          {/* Right / Interactive Code Terminal Mockup */}
          <div className="md:w-1/2 flex items-center justify-center w-full">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-lg glass rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(138,43,226,0.15)] flex flex-col font-mono text-sm"
            >
              {/* Window Header */}
              <div className="bg-black/40 px-6 py-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-gray-400 text-xs flex items-center gap-2">
                  <FileCode size={14} className="text-cyan-400" />
                  <span>developer.json</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Code Editor Body */}
              <div className="p-6 space-y-3 bg-[#0a0a0a]/60 leading-relaxed text-gray-300">
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">1</span>
                  <span><span className="text-purple-400">const</span> developer = &#123;</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">2</span>
                  <span className="pl-4">name: <span className="text-cyan-300">"Jignesh Maurya"</span>,</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">3</span>
                  <span className="pl-4">education: <span className="text-cyan-300">"BSc IT Student"</span>,</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">4</span>
                  <span className="pl-4">focus: <span className="text-purple-300">["Clean Code", "Web Apps", "DB Design"]</span>,</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">5</span>
                  <span className="pl-4">languages: <span className="text-yellow-300">["HTML/CSS", "JavaScript", "PHP", "SQL"]</span>,</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">6</span>
                  <span className="pl-4">libraries: <span className="text-blue-300">["React"]</span>,</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">7</span>
                  <span className="pl-4">philosophy: <span className="text-pink-300">"Keep code simple and easy to maintain."</span></span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none w-4 text-right">8</span>
                  <span>&#125;;</span>
                </div>
                <div className="flex gap-4 mt-6 pt-4 border-t border-white/5 text-gray-500 text-xs justify-between">
                  <span>UTF-8</span>
                  <span className="text-cyan-400/80 hover:text-cyan-400 cursor-pointer flex items-center gap-1 transition-colors duration-300">
                    <Terminal size={12} /> Live Environment
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
