import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    // Typewriter effect using GSAP
    const words = ["Creative Developer", "UX/UI Enthusiast", "3D Web Explorer"];
    let tl = gsap.timeline({ repeat: -1 });

    words.forEach((word) => {
      let tlText = gsap.timeline({ repeat: 1, yoyo: true, repeatDelay: 2 });
      tlText.to(textRef.current, { duration: word.length * 0.1, text: word, ease: "none" });
      tl.add(tlText);
    });
  }, []);

  useEffect(() => {
    // 3D Scroll animation: Move profile image from Hero to About section
    const ctx = gsap.context(() => {
      const img = document.getElementById('profile-img');
      const target = document.getElementById('about-img-target');
      
      if (img && target) {
        // Wait briefly for layout to settle
        setTimeout(() => {
          const imgRect = img.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          
          gsap.to(img, {
            x: () => {
              const r1 = document.getElementById('about-img-target').getBoundingClientRect();
              const r2 = img.getBoundingClientRect();
              // When calculating x/y dynamically, we have to subtract any existing GSAP transforms from r2
              return r1.left - (r2.left - gsap.getProperty(img, "x"));
            },
            y: () => {
              const r1 = document.getElementById('about-img-target').getBoundingClientRect();
              const r2 = img.getBoundingClientRect();
              return r1.top - (r2.top - gsap.getProperty(img, "y"));
            },
            scale: () => {
              const r1 = document.getElementById('about-img-target').getBoundingClientRect();
              const r2 = img.getBoundingClientRect();
              return r1.width / (r2.width / gsap.getProperty(img, "scaleX"));
            },
            transformOrigin: "top left",
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: "#home",
              start: "bottom bottom", 
              endTrigger: "#about",
              end: "center center",   
              scrub: true,
              invalidateOnRefresh: true
            }
          });
        }, 300);
      }
    });
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20" ref={containerRef}>
      
      {/* Background Glow Wrapper to prevent scrollbars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between z-10"
        style={{ y, opacity }}
      >
        <div className="w-full md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-lg md:text-xl font-medium tracking-widest text-cyan-400 mb-4 uppercase">
              Welcome to my universe
            </h2>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1]">
              Hi, I'm <span className="text-gradient">Jignesh</span><br/>
              <span className="text-3xl md:text-5xl font-bold text-gray-300 mt-2 block h-[60px]" ref={textRef}></span>
            </h1>
            <p className="text-gray-400 text-lg max-w-lg mx-auto md:mx-0 mb-10 leading-relaxed font-light">
              I build immersive digital experiences that combine modern aesthetics with cutting-edge web technologies, designed to leave a lasting impression.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5">
              <a 
                href="#projects" 
                className="px-8 py-3.5 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] w-full sm:w-auto text-center"
              >
                View Work
              </a>
              <a 
                href="#contact" 
                className="px-8 py-3.5 border border-white/20 glass rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-medium w-full sm:w-auto text-center flex items-center justify-center gap-2"
              >
                Let's Talk
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center md:justify-start gap-6">
              {[
                { icon: <Github size={20} />, href: "https://github.com" },
                { icon: <Linkedin size={20} />, href: "https://linkedin.com" },
                { icon: <Twitter size={20} />, href: "https://twitter.com" },
                { icon: <Mail size={20} />, href: "mailto:hello@example.com" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,210,255,0.5)] transition-all duration-300 group"
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3D Model / Image Replacement for Hero - Glowing avatar illustration concept */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]"
          >
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border border-purple-500/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-cyan-500/30 animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* Center glow sphere mimicking a profile */}
            <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-purple-800 to-cyan-400 opacity-20 blur-2xl" />
            
            <div className="absolute inset-8 rounded-full z-30 glass flex items-center justify-center border-purple-500/20 bg-black/40 backdrop-blur-sm shadow-[0_0_50px_rgba(138,43,226,0.3)] pointer-events-none">
              {/* This is the profile image that will move to the About section */}
              {/* Add your original image URL in the src below */}
              <img 
                id="profile-img" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop" 
                alt="Jignesh Maurya" 
                className="w-full h-full object-cover rounded-full transform origin-top-left"
              />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-12 left-0 z-20 glass px-4 py-2 rounded-xl border border-white/10 text-sm font-semibold flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" /> Available
            </motion.div>
            
            <motion.div 
              animate={{ y: [10, -10, 10] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 right-0 z-20 glass px-4 py-2 rounded-xl border border-white/10 text-xs font-bold font-mono text-cyan-400"
            >
              {"<React />"}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-2 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1 h-8 rounded-full bg-gradient-to-b from-purple-500 to-transparent p-[1px]"
        >
          <div className="w-full h-1/2 bg-white rounded-full shadow-[0_0_10px_white]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
