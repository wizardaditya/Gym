import { Dumbbell, Instagram, Facebook, Youtube, Twitter, ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useAnimations';

const quickLinks = [
  { label: 'About', id: 'about' },
  { label: 'Programs', id: 'programs' },
  { label: 'Trainers', id: 'trainers' },
  { label: 'Pricing', id: 'pricing' },
  { label: 'Schedule', id: 'schedule' },
  { label: 'Contact', id: 'contact' },
];

const programs = [
  'Strength Training',
  'Weight Loss',
  'CrossFit',
  'Personal Training',
  'MMA & Boxing',
  'Yoga & Flexibility',
];

export default function Footer() {
  const scrollTo = useSmoothScroll();

  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Dumbbell className="w-6 h-6 text-neon-orange" />
              <span className="font-heading text-xl font-bold tracking-wider uppercase">Olympic <span className="gradient-text">Gym</span></span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">Jabalpur's premier fitness destination. Forging champions since 2014.</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-neon-orange hover:bg-accent-500/10 transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="text-sm text-gray-500 hover:text-neon-orange transition-colors">{link.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-white mb-5">Programs</h4>
            <ul className="space-y-3">
              {programs.map((p) => (
                <li key={p}><span className="text-sm text-gray-500">{p}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-white mb-5">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Get fitness tips, updates, and exclusive offers straight to your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="your@email.com" className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/30 transition-all" />
              <button className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-neon-orange to-neon-red text-white text-sm font-heading tracking-wider uppercase hover:shadow-lg hover:shadow-accent-500/20 transition-all">Go</button>
            </div>
          </div>
        </div>

        <div className="divider-glow mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} Olympic Gym, Civil Lines, Jabalpur. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group flex items-center gap-2 text-xs text-gray-500 hover:text-neon-orange transition-colors">
            Back to Top <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
