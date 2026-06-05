import { motion } from 'framer-motion';
import { Wind, Dumbbell, Lock, Heart, Coffee, Users, Droplets, Snowflake } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const facilities = [
  { icon: Wind, title: 'Steam Bath', desc: 'Post-workout recovery with premium steam room' },
  { icon: Dumbbell, title: 'Modern Equipment', desc: 'Technogym & Hammer Strength imported machines' },
  { icon: Lock, title: 'Locker Rooms', desc: 'Secure personal lockers with 24/7 access' },
  { icon: Heart, title: 'Cardio Arena', desc: '30+ treadmills, cycles, and elliptical stations' },
  { icon: Coffee, title: 'Protein Bar', desc: 'Fresh shakes, supplements, and healthy snacks' },
  { icon: Users, title: 'Group Classes', desc: 'Yoga, Zumba, HIIT, and dance studios' },
  { icon: Droplets, title: 'Shower Area', desc: 'Clean, spacious hot & cold shower facility' },
  { icon: Snowflake, title: 'AC Workout Space', desc: 'Fully air-conditioned training floors' },
];

export default function Facilities() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="facilities" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div className="absolute inset-0">
        <img src="https://images.pexels.com/photos/1956370/pexels-photo-1956370.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Gym background" className="w-full h-full object-cover opacity-[0.08]" loading="lazy" />
        <div className="absolute inset-0 bg-dark-950/90" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">World-Class Facilities</span>
          <h2 className="section-heading mb-4">Premium <span className="gradient-text">Amenities</span></h2>
          <p className="section-subheading mx-auto">Every detail is designed for your comfort, performance, and recovery.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facilities.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass-card rounded-2xl p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-accent-500/10 flex items-center justify-center mb-4 group-hover:bg-accent-500/20 transition-colors duration-300">
                <f.icon className="w-7 h-7 text-neon-orange" />
              </div>
              <h3 className="font-heading text-base font-semibold tracking-wider uppercase mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
