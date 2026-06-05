import { motion } from 'framer-motion';
import { Dumbbell, Flame, Zap, Target, User, Swords, Heart, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const programs = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    desc: 'Progressive overload programs designed for maximum muscle hypertrophy and raw power development.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop',
  },
  {
    icon: Flame,
    title: 'Weight Loss',
    desc: 'Science-backed fat loss programs combining HIIT, resistance training, and nutritional coaching.',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&auto=format&fit=crop',
  },
  {
    icon: Zap,
    title: 'Functional Fitness',
    desc: 'Real-world movement patterns that enhance mobility, stability, and everyday performance.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop',
  },
  {
    icon: Target,
    title: 'CrossFit',
    desc: 'High-intensity constantly varied workouts that forge elite conditioning and mental toughness.',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&auto=format&fit=crop',
  },
  {
    icon: User,
    title: 'Personal Training',
    desc: 'One-on-one coaching with customized programming, form correction, and accountability tracking.',
    image: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&auto=format&fit=crop',
  },
  {
    icon: Swords,
    title: 'MMA & Boxing',
    desc: 'Combat training combining striking, grappling, and conditioning for fighters and enthusiasts.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&auto=format&fit=crop',
  },
  {
    icon: Heart,
    title: 'Yoga & Flexibility',
    desc: 'Mind-body sessions focused on deep stretching, breathwork, and functional flexibility.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop',
  },
  {
    icon: Sparkles,
    title: "Women's Fitness",
    desc: 'Empowering programs designed for women — strength, toning, and confidence in a supportive space.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop',
  },
];

export default function Programs() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="programs" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">
            Our Programs
          </span>
          <h2 className="section-heading mb-4">
            Train With <span className="gradient-text">Purpose</span>
          </h2>
          <p className="section-subheading mx-auto">
            Choose your path. Every program is engineered by certified coaches to deliver
            measurable, lasting results.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass-card rounded-2xl overflow-hidden"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
                <div className="absolute top-3 left-3 glass rounded-lg p-2">
                  <p.icon className="w-5 h-5 text-neon-orange" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold tracking-wider uppercase mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
