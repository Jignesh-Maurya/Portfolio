import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillsData = [
  { name: 'React', level: 90, color: 'from-blue-400 to-cyan-300' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-orange-400' },
  { name: 'HTML5 & CSS3', level: 95, color: 'from-cyan-400 to-teal-300' },
  { name: 'PHP', level: 80, color: 'from-indigo-400 to-purple-400' },
  { name: 'SQL / Databases', level: 85, color: 'from-green-400 to-emerald-300' },
];

const backendSkills = ['PHP OOP', 'MySQL', 'Relational Databases', 'phpMyAdmin', 'RESTful APIs', 'SQL Queries'];
const toolsSkills = ['Git / GitHub', 'VS Code', 'XAMPP / Local Server', 'Tailwind CSS', 'Bootstrap', 'Figma'];

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-24 relative bg-black/20" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 inline-flex items-center gap-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">03.</span>
            My Arsenal
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Progress Bars */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Core Competencies</h3>
            {skillsData.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-200">{skill.name}</span>
                  <span className="font-mono text-sm text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color} shadow-[0_0_10px_currentColor]`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Badges / Grids */}
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Backend & Databases</h3>
              <div className="flex flex-wrap gap-3">
                {backendSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="glass px-5 py-2.5 rounded-xl border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-colors text-sm font-medium text-gray-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">Tools & Libraries</h3>
              <div className="flex flex-wrap gap-3">
                {toolsSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.05 + 0.3 }}
                    className="glass px-5 py-2.5 rounded-xl border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors text-sm font-medium text-gray-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
