import { motion } from 'framer-motion';
import { ChevronDown, Flame, Users, Trophy, Zap } from 'lucide-react';
import { useCountUp, useSmoothScroll } from '../hooks/useAnimations';

const stats = [
  { icon: Users, value: 5000, suffix: '+', label: 'Active Members' },
  { icon: Trophy, value: 15, suffix: '+', label: 'Expert Coaches' },
  { icon: Flame, value: 10, suffix: 'yr', label: 'Experience' },
  { icon: Zap, value: 98, suffix: '%', label: 'Success Rate' },
];

function StatCounter({ stat }: { stat: typeof stats[number] }) {
  const { count, ref } = useCountUp(stat.value, 2000);
  return (
    <div ref={ref} className="glass-card rounded-xl p-5">
      <stat.icon className="w-6 h-6 text-neon-orange mx-auto mb-2" />
      <div className="font-heading text-3xl md:text-4xl font-bold text-white">
        {count}{stat.suffix}
      </div>
      <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">{stat.label}</div>
    </div>
  );
}

export default function Hero() {
  const scrollTo = useSmoothScroll();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ minHeight: '100dvh' }}>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&auto=format&fit=crop"
          alt="Gym interior"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/60 to-dark-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/50 to-transparent" />
      </div>

      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-orange/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-red/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-accent-500/20">
            <span className="w-2 h-2 bg-neon-orange rounded-full animate-pulse" />
            <span className="text-sm font-medium tracking-wider uppercase text-accent-400">
              Trimurti Nagar, Jabalpur
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tight leading-none mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Forge Your{' '}
          <br className="hidden sm:block" />
          <span className="gradient-text">Ultimate</span>{' '}
          Physique
        </motion.h1>

        <motion.p
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Where discipline meets transformation. Train with world-class coaches,
          crush your limits, and sculpt the strongest version of yourself.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button onClick={() => scrollTo('pricing')} className="btn-primary text-base">
            <span>Start Transformation</span>
          </button>
          <button onClick={() => scrollTo('contact')} className="btn-outline text-base">
            Book Free Trial
          </button>
          <button onClick={() => scrollTo('programs')} className="btn-outline text-base !border-white/20 !text-white hover:!border-accent-500/50 hover:!text-accent-400">
            Explore Programs
          </button>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gray-400 hover:text-neon-orange transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}
