import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const testimonials = [
  {
    name: 'Rahul Verma',
    role: 'Lost 22kg in 6 months',
    rating: 5,
    text: "I walked into Olympic Gym at 98kg feeling hopeless. Arjun sir's strength program and the nutrition plan changed everything. I'm now 76kg and lifting weights I never imagined. This place doesn't just change your body — it changes your mindset.",
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Sneha Patel',
    role: "Women's Fitness Champion, 2024",
    rating: 5,
    text: "As a working mother, I never thought I could commit to fitness. Ananya ma'am designed a program that respects my schedule and pushes me at the same time. The women's section is private, comfortable, and empowering. I've never felt stronger.",
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Aditya Khanna',
    role: 'CrossFit athlete, 2-year member',
    rating: 5,
    text: "The CrossFit box at Olympic Gym is on another level. Raghav pushes us through WODs that humble everyone — beginners to advanced. The community here actually shows up for each other. Best decision I made was walking through those doors.",
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Meera Agarwal',
    role: 'Lost 15kg, reversed prediabetes',
    rating: 5,
    text: "My doctor warned me about prediabetes. Neha ma'am's fat loss program and diet plan brought my sugar levels back to normal in 5 months. The personal attention and weekly check-ins kept me accountable. Olympic Gym literally saved my health.",
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Karan Singh Thakur',
    role: 'MMA practitioner, 1-year member',
    rating: 5,
    text: "I joined for MMA training and ended up finding a whole community. Vikram sir's boxing sessions are intense — the kind that build real fighters. The gym has proper bags, a ring, and conditioning equipment. Absolutely world-class facility.",
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export default function Testimonials() {
  const { ref, isInView } = useInView(0.1);
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[current];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-neon-orange rounded-full blur-[120px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">Testimonials</span>
          <h2 className="section-heading mb-4">Voices of <span className="gradient-text">Transformation</span></h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-strong rounded-2xl p-8 md:p-10 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-accent-500/30" loading="lazy" />
                  <div>
                    <h4 className="font-heading text-lg font-semibold tracking-wider uppercase">{t.name}</h4>
                    <p className="text-sm text-neon-orange">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-accent-500 text-accent-500' : 'text-gray-600'}`} />
                  ))}
                </div>
                <p className="text-gray-300 text-lg leading-relaxed italic">"{t.text}"</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8">
              <button onClick={prev} className="p-2 rounded-lg glass hover:bg-white/10 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-neon-orange w-6' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button onClick={next} className="p-2 rounded-lg glass hover:bg-white/10 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
