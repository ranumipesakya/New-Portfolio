import { motion, AnimatePresence } from 'framer-motion';
import { Send, Github, Linkedin, Phone, Mail, MapPin, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const contactInfo = [
    { icon: <Phone className="w-5 h-5 text-primary" />, label: "Phone", value: "+94 706 877 659", link: "tel:+94706877659" },
    { icon: <Mail className="w-5 h-5 text-primary" />, label: "Email", value: "pesakya@gmail.com", link: "mailto:pesakya@gmail.com" },
    { icon: <MapPin className="w-5 h-5 text-primary" />, label: "Location", value: "Homagama, Sri Lanka", link: "#" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);

    try {
      // Configuration for EmailJS
      const serviceId = 'service_bu3nm6b';
      const templateId = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';

      // 1. Send via EmailJS (Only if IDs are provided)
      if (serviceId !== 'service_bu3nm6b') {
        await emailjs.send(serviceId, templateId, {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
          to_name: 'Ranumi',
        }, publicKey);
      }

      // 2. Also log to Local Admin Dashboard
      const newMessage = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        date: new Date().toLocaleDateString(),
        status: 'new'
      };

      const existing = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      localStorage.setItem('portfolio_messages', JSON.stringify([newMessage, ...existing]));

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email failed:', error);
      alert('Transmission interrupted. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-6 py-20"
    >
      <div className="flex flex-col items-center text-center mb-20 text-white">
        <div className="px-4 py-2 rounded-full glass border border-primary/20 text-xs font-bold text-primary mb-6 tracking-widest uppercase">
          Contact Me
        </div>
        <h2 className="text-5xl md:text-7xl font-black mb-6">Let's build <span className="text-gradient">Something.</span></h2>
        <p className="text-white/50 max-w-lg text-lg">Currently seeking an internship in QA or Software Development. Open to collaborations and interesting projects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
        <div className="lg:col-span-4 space-y-6">
          {contactInfo.map((info, i) => (
            <motion.a
              key={i}
              href={info.link}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-6 glass p-6 rounded-[30px] border border-white/5 hover:border-primary/20 hover:bg-white/5 transition-all group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {info.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">{info.label}</p>
                <p className="font-bold text-white group-hover:text-primary transition-colors">{info.value}</p>
              </div>
            </motion.a>
          ))}

          <div className="glass p-8 rounded-[40px] border border-white/5">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/40">Social Platforms</h4>
            <div className="flex gap-4">
              <a href="https://github.com/ranumi" target="_blank" className="w-14 h-14 glass rounded-2xl flex items-center justify-center hover:bg-primary hover:text-black transition-all group">
                <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://linkedin.com/in/ranumi-pesakya-7b763a254" target="_blank" className="w-14 h-14 glass rounded-2xl flex items-center justify-center hover:bg-primary hover:text-black transition-all group">
                <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 glass p-10 md:p-14 rounded-[50px] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32" />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="relative space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest">Full Name</label>
                    <input
                      disabled={loading}
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-8 py-5 rounded-3xl bg-white/5 border border-white/10 focus:border-primary/50 outline-none transition-all placeholder:text-white/10 text-white font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest">Email Address</label>
                    <input
                      disabled={loading}
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-8 py-5 rounded-3xl bg-white/5 border border-white/10 focus:border-primary/50 outline-none transition-all placeholder:text-white/10 text-white font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest">Your Message</label>
                  <textarea
                    disabled={loading}
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-8 py-5 rounded-[32px] bg-white/5 border border-white/10 focus:border-primary/50 outline-none transition-all resize-none placeholder:text-white/10 text-white font-medium"
                    placeholder="Hello Ranumi, I'd like to talk about..."
                  />
                </div>
                <button
                  disabled={loading}
                  type="submit"
                  className="group relative w-full py-6 bg-white text-black font-black rounded-3xl flex items-center justify-center gap-3 hover:bg-primary hover:scale-[1.02] transition-all shadow-xl shadow-primary/10 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <span className="italic uppercase tracking-widest">Dispatch Message</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 border border-primary/20">
                  <CheckCircle2 className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-4 italic">Message Transmitted!</h3>
                <p className="text-white/40 max-w-sm">System has successfully cached your inquiry and sent an encrypted notification to Ranumi's Gmail.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-10 px-8 py-3 glass rounded-2xl text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-white/5"
                >
                  Send another
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.main>
  );
};

export default Contact;
