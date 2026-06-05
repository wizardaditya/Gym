import { motion } from 'framer-motion';
import { useInView } from '../hooks/useAnimations';

const images = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop', alt: 'Weight training', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&auto=format&fit=crop', alt: 'Cardio workout', span: '' },
  { src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop', alt: 'Gym interior', span: '' },
  { src: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&auto=format&fit=crop', alt: 'Functional fitness', span: '' },
  { src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&auto=format&fit=crop', alt: 'Personal training', span: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop', alt: 'Women training', span: '' },
  { src: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&auto=format&fit=crop', alt: 'Boxing session', span: '' },
  { src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop', alt: 'Yoga class', span: 'md:col-span-2' },
];

export default function Gallery() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">Transformations</span>
          <h2 className="section-heading mb-4">Real People. <span className="gradient-text">Real Results.</span></h2>
          <p className="section-subheading mx-auto">Every rep counts. These transformations are the proof of dedication, discipline, and expert coaching.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group rounded-xl overflow-hidden cursor-pointer ${img.span}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-heading tracking-wider uppercase text-white">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
