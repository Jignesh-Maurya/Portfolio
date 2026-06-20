import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef();
  
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // EmailJS logic
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Using dummy IDs for demo purposes. User can replace these later.
    emailjs.send(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      {
        from_name: form.name,
        to_name: 'Jignesh',
        from_email: form.email,
        to_email: 'hello@jignesh.com',
        message: form.message,
      },
      'YOUR_PUBLIC_KEY'
    ).then(() => {
      setLoading(false);
      setSuccess(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    }).catch((error) => {
      setLoading(false);
      console.error(error);
      alert('Something went wrong. Please try again later.');
    });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background flair */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/10 z-0"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row gap-16">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 flex items-center gap-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">04.</span>
            Let's Collaborate
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mb-8"></div>
          
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            I'm currently open to new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="glass p-8 rounded-2xl border border-white/5 space-y-6">
            <div>
              <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-widest mb-2">Location</h4>
              <p className="text-xl font-semibold text-white">Mumbai, India (Remote worldwide)</p>
            </div>
            <div>
              <h4 className="text-sm font-mono text-purple-400 uppercase tracking-widest mb-2">Email</h4>
              <p className="text-xl font-semibold text-white hover:text-cyan-400 transition-colors cursor-pointer">hello@jignesh.com</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:w-1/2"
        >
          <form 
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col gap-6"
          >
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 h-full gap-4"
              >
                <CheckCircle size={64} className="text-green-400 shrink-0" />
                <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                <p className="text-gray-400">Thanks for reaching out. I'll get back to you shortly.</p>
              </motion.div>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/40 border-b-2 border-white/10 px-4 py-3 text-white outline-none focus:border-cyan-400 transition-colors placeholder:text-gray-600 rounded-t-lg"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/40 border-b-2 border-white/10 px-4 py-3 text-white outline-none focus:border-purple-400 transition-colors placeholder:text-gray-600 rounded-t-lg"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Your Message</label>
                  <textarea
                    rows={5}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/40 border-b-2 border-white/10 px-4 py-3 text-white outline-none focus:border-gradient transition-colors resize-none placeholder:text-gray-600 rounded-t-lg focus:border-pink-500"
                    placeholder="What do you want to build?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-4 px-8 py-4 bg-white text-black font-bold rounded-lg hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <>Sending... <Loader2 className="animate-spin" size={20} /></>
                  ) : (
                    <>Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                  )}
                </button>
              </>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
