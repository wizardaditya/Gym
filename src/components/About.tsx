import { motion } from 'framer-motion';
import { Award, Users, Clock, TrendingUp } from 'lucide-react';
import { useInView, useCountUp } from '../hooks/useAnimations';

const features = [
  { icon: Award, title: 'Certified Coaches', desc: 'Internationally certified trainers with proven track records' },
  { icon: Users, title: 'Community Driven', desc: 'A supportive environment that pushes you beyond your limits' },
  { icon: Clock, title: '10+ Years Legacy', desc: 'A decade of transforming lives through disciplined fitness' },
  { icon: TrendingUp, title: 'Personalized Plans', desc: 'Custom programs tailored to your body, goals, and lifestyle' },
];

const counters = [
  { value: 5000, suffix: '+', label: 'Active Members' },
  { value: 15, suffix: '+', label: 'Certified Coaches' },
  { value: 10, suffix: ' Yrs', label: 'Experience' },
  { value: 98, suffix: '%', label: 'Success Rate' },
];

function CounterBox({ counter }: { counter: typeof counters[number] }) {
  const { count, ref } = useCountUp(counter.value, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-2xl font-bold text-neon-orange">
        {count}{counter.suffix}
      </div>
      <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">
        {counter.label}
      </div>
    </div>
  );
}

export default function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 -left-48 w-96 h-96 bg-neon-orange rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-neon-red rounded-full blur-[120px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">
              About Us
            </span>
            <h2 className="section-heading mb-6">
              More Than a Gym.{' '}
              <span className="gradient-text">A Movement.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Olympic Gym is Jabalpur's premier fitness destination, equipped with
              state-of-the-art imported machinery from Technogym and Hammer Strength.
              Our facility in Civil Lines is designed for those who refuse to settle for
              average — from Olympic lifting platforms to dedicated cardio arenas.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              With a decade of excellence, our certified coaches deliver personalized
              guidance across strength, fat loss, CrossFit, and functional fitness.
              Every member is a part of our driven community where transformation is not
              optional — it's the standard.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="glass-card rounded-xl p-4"
                >
                  <f.icon className="w-5 h-5 text-neon-orange mb-2" />
                  <h4 className="font-heading text-sm font-semibold tracking-wider uppercase mb-1">
                    {f.title}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Olympic Gym interior"
                className="w-full aspect-[4/5] object-cover rounded-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 glass-strong rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-4">
                {counters.map((c) => (
                  <CounterBox key={c.label} counter={c} />
                ))}
              </div>
            </div>

            <div className="absolute top-4 right-4 glass-strong rounded-xl px-4 py-2">
              <span className="font-accent text-2xl text-neon-orange">EST. 2014</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
