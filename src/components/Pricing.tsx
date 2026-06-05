import { motion } from 'framer-motion';
import { Check, Star, Crown } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const plans = [
  {
    name: 'Basic',
    price: '2,499',
    period: '/month',
    desc: 'Perfect for beginners starting their fitness journey',
    features: [
      'Access to gym floor & cardio zone',
      '2 group classes per week',
      'Locker room & shower access',
      'Basic fitness assessment',
      'WhatsApp support',
    ],
    popular: false,
    icon: Star,
  },
  {
    name: 'Pro',
    price: '4,999',
    period: '/month',
    desc: 'For those serious about their transformation',
    features: [
      'Full gym & cardio access',
      'Unlimited group classes',
      'Monthly body composition analysis',
      'Nutrition guideline booklet',
      'Dedicated trainer supervision',
      'Steam bath access',
      'Protein bar discount',
    ],
    popular: true,
    icon: Crown,
  },
  {
    name: 'Elite Transformation',
    price: '8,999',
    period: '/month',
    desc: 'Complete 360-degree fitness partnership',
    features: [
      'Everything in Pro plan',
      '4 personal training sessions/month',
      'Custom meal plan by nutritionist',
      'Weekly progress tracking',
      'Priority scheduling',
      'MMA / Boxing access',
      'Exclusive member events',
      'Supplement discount partner',
    ],
    popular: false,
    icon: Crown,
  },
];

export default function Pricing() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="pricing" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-orange rounded-full blur-[200px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">
            Membership Plans
          </span>
          <h2 className="section-heading mb-4">
            Invest In Your <span className="gradient-text">Transformation</span>
          </h2>
          <p className="section-subheading mx-auto">
            Choose the plan that matches your commitment level. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative group rounded-2xl overflow-hidden ${
                plan.popular
                  ? 'glass-strong border-2 border-accent-500/30 shadow-lg shadow-accent-500/5'
                  : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-r from-neon-orange to-neon-red text-white text-xs font-heading tracking-widest uppercase px-4 py-1.5 rounded-bl-xl">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${plan.popular ? 'bg-accent-500/20' : 'bg-white/5'}`}>
                    <plan.icon className={`w-5 h-5 ${plan.popular ? 'text-neon-orange' : 'text-gray-400'}`} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-wider uppercase">
                    {plan.name}
                  </h3>
                </div>

                <p className="text-sm text-gray-500 mb-6">{plan.desc}</p>

                <div className="mb-6">
                  <span className="font-heading text-4xl md:text-5xl font-bold">
                    ₹{plan.price}
                  </span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-neon-orange' : 'text-gray-500'}`} />
                      <span className="text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3.5 rounded-xl font-heading text-sm tracking-widest uppercase transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-neon-orange to-neon-red text-white hover:shadow-lg hover:shadow-accent-500/20 hover:-translate-y-0.5'
                      : 'border border-white/10 text-gray-300 hover:border-accent-500/30 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Get Started
                </button>
              </div>

              {plan.popular && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none animate-glow-pulse" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
