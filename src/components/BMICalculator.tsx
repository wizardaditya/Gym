import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

function getBMICategory(bmi: number) {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400', bg: 'bg-blue-400/10', advice: 'Focus on calorie surplus, strength training, and protein-rich meals to build healthy mass.' };
  if (bmi < 25) return { label: 'Normal Weight', color: 'text-green-400', bg: 'bg-green-400/10', advice: 'Maintain your routine with balanced training — strength, cardio, and recovery.' };
  if (bmi < 30) return { label: 'Overweight', color: 'text-yellow-400', bg: 'bg-yellow-400/10', advice: 'Combine calorie deficit with HIIT and resistance training for effective fat loss.' };
  return { label: 'Obese', color: 'text-red-400', bg: 'bg-red-400/10', advice: 'Start with low-impact cardio and supervised training. Consult our nutritionist for a meal plan.' };
}

export default function BMICalculator() {
  const { ref, isInView } = useInView(0.1);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const calculate = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const result = w / (h * h);
      setBmi(Math.round(result * 10) / 10);
      setShowResult(true);
    }
  };

  const category = bmi ? getBMICategory(bmi) : null;

  const reset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setShowResult(false);
  };

  return (
    <section id="bmi" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">
            Fitness Tools
          </span>
          <h2 className="section-heading mb-4">
            BMI <span className="gradient-text">Calculator</span>
          </h2>
          <p className="section-subheading mx-auto">
            Know your starting point. Calculate your Body Mass Index and get personalized fitness recommendations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="glass-strong rounded-2xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-accent-500/10">
                <Calculator className="w-6 h-6 text-neon-orange" />
              </div>
              <h3 className="font-heading text-xl tracking-wider uppercase">Calculate Your BMI</h3>
            </div>

            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Height (cm)</label>
                      <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="e.g. 175"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Weight (kg)</label>
                      <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="e.g. 72"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all"
                      />
                    </div>
                    <button onClick={calculate} className="btn-primary w-full !py-4 text-base">
                      <span className="flex items-center justify-center gap-2">
                        Calculate <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {bmi && category && (
                    <div className="text-center space-y-6">
                      <div>
                        <div className="font-heading text-6xl md:text-7xl font-bold gradient-text mb-2">{bmi}</div>
                        <div className={`inline-block px-4 py-1.5 rounded-full ${category.bg} ${category.color} font-heading text-sm tracking-wider uppercase`}>
                          {category.label}
                        </div>
                      </div>

                      <div className="w-full bg-dark-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((bmi / 40) * 100, 100)}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />
                      </div>

                      <div className="glass rounded-xl p-4 text-left">
                        <h4 className="font-heading text-sm tracking-wider uppercase text-neon-orange mb-2">Recommendation</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{category.advice}</p>
                      </div>

                      <button onClick={reset} className="btn-outline w-full !py-3 text-sm">Calculate Again</button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
