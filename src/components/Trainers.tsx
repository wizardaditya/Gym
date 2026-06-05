import { motion } from 'framer-motion';
import { useInView } from '../hooks/useAnimations';

const trainers = [
  {
    name: 'Arjun Malhotra',
    title: 'Strength & Conditioning Coach',
    exp: '12 Years',
    spec: 'Powerlifting, Hypertrophy, Sports Performance',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&auto=format&fit=crop',
  },
  {
    name: 'Neha Kapoor',
    title: 'Fat Loss & Nutrition Specialist',
    exp: '9 Years',
    spec: 'Body Transformation, Nutrition Planning',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&auto=format&fit=crop',
  },
  {
    name: 'Raghav Sinha',
    title: 'CrossFit Level-2 Trainer',
    exp: '8 Years',
    spec: 'CrossFit, HIIT, Functional Movement',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&auto=format&fit=crop',
  },
  {
    name: 'Priya Sharma',
    title: 'Yoga & Mobility Coach',
    exp: '10 Years',
    spec: 'Ashtanga Yoga, Deep Stretch, Breathwork',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500&auto=format&fit=crop',
  },
  {
    name: 'Vikram Rathore',
    title: 'MMA & Boxing Coach',
    exp: '11 Years',
    spec: 'Muay Thai, Boxing, Combat Conditioning',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop',
  },
  {
    name: 'Ananya Joshi',
    title: "Women's Fitness Specialist",
    exp: '7 Years',
    spec: 'Toning, Pilates, Women-Specific Programming',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&auto=format&fit=crop',
  },
];

export default function Trainers() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="trainers" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-neon-orange rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">
            Expert Coaches
          </span>
          <h2 className="section-heading mb-4">
            Meet Your <span className="gradient-text">Mentors</span>
          </h2>
          <p className="section-subheading mx-auto">
            Certified professionals who live and breathe fitness. They don't just coach — they transform.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass-card rounded-2xl overflow-hidden"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-block px-3 py-1 rounded-full glass text-accent-400 text-xs font-heading tracking-wider uppercase mb-2">
                    {t.exp} Experience
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-semibold tracking-wider uppercase">
                  {t.name}
                </h3>
                <p className="text-neon-orange text-sm font-medium mt-1">{t.title}</p>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{t.spec}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
