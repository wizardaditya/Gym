import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Send, Clock } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function Contact() {
  const { ref, isInView } = useInView(0.1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    { icon: MapPin, label: 'Address', value: 'Dutt Residency, Near Railway Stadium, 2nd Bridge Road, Civil Lines, Jabalpur, MP', href: 'https://maps.google.com/?q=Dutt+Residency+Civil+Lines+Jabalpur' },
    { icon: Phone, label: 'Phone', value: '+91 76140 12345', href: 'tel:+917614012345' },
    { icon: Mail, label: 'Email', value: 'info@olympicgymjabalpur.com', href: 'mailto:info@olympicgymjabalpur.com' },
    { icon: Clock, label: 'Hours', value: 'Mon-Sat: 5:30 AM - 10:00 PM | Sun: 7:00 AM - 12:00 PM', href: '' },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">Get In Touch</span>
          <h2 className="section-heading mb-4">Start Your <span className="gradient-text">Journey</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-strong rounded-2xl p-8 h-full">
              <div className="space-y-6 mb-8">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex gap-4">
                    <div className="p-2.5 rounded-xl bg-accent-500/10 h-fit">
                      <info.icon className="w-5 h-5 text-neon-orange" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm tracking-wider uppercase text-gray-400 mb-1">{info.label}</h4>
                      {info.href ? (
                        <a href={info.href} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-neon-orange transition-colors text-sm">{info.value}</a>
                      ) : (
                        <p className="text-gray-300 text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href="https://wa.me/917614012345?text=Hi%2C%20I%27m%20interested%20in%20joining%20Olympic%20Gym"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-heading text-sm tracking-wider uppercase transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
                <a
                  href="tel:+917614012345"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 hover:border-accent-500/30 hover:bg-white/5 text-gray-300 font-heading text-sm tracking-wider uppercase transition-all"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </div>

              <div className="mt-8 rounded-xl overflow-hidden border border-white/5">
                <iframe
                  title="Olympic Gym Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.6!2d79.96!3d23.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCivil+Lines+Jabalpur!5e0!3m2!1sen!2sin!4v1"
                  className="w-full h-48 border-0 grayscale contrast-125 opacity-70"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8">
              <h3 className="font-heading text-xl tracking-wider uppercase mb-6">Book Your Free Trial</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Full Name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 font-medium">Email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 font-medium">Phone</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 9876543210" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-medium">Message</label>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your fitness goals..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all resize-none" />
                </div>
                <button type="submit" disabled={submitted} className="btn-primary w-full !py-4 text-base disabled:opacity-60">
                  <span className="flex items-center justify-center gap-2">
                    {submitted ? 'Message Sent!' : 'Send Message'}
                    <Send className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
