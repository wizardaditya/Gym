import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useAnimations';

const schedule = [
  { time: '06:00', cls: 'Yoga', trainer: 'Priya Sharma', mon: true, tue: false, wed: true, thu: false, fri: true, sat: true, sun: false },
  { time: '07:00', cls: 'HIIT', trainer: 'Raghav Sinha', mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
  { time: '08:00', cls: 'Strength', trainer: 'Arjun Malhotra', mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
  { time: '09:00', cls: "Women's Fitness", trainer: 'Ananya Joshi', mon: true, tue: false, wed: true, thu: false, fri: true, sat: true, sun: false },
  { time: '10:30', cls: 'Zumba', trainer: 'Neha Kapoor', mon: false, tue: true, wed: false, thu: true, fri: false, sat: true, sun: false },
  { time: '17:00', cls: 'CrossFit', trainer: 'Raghav Sinha', mon: true, tue: false, wed: true, thu: false, fri: true, sat: false, sun: false },
  { time: '18:00', cls: 'MMA & Boxing', trainer: 'Vikram Rathore', mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
  { time: '19:00', cls: 'Cardio Blast', trainer: 'Neha Kapoor', mon: true, tue: false, wed: true, thu: false, fri: true, sat: true, sun: false },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const dayKeys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

const classColors: Record<string, string> = {
  'Yoga': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'HIIT': 'bg-red-500/10 text-red-400 border-red-500/20',
  'Strength': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  "Women's Fitness": 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  'Zumba': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'CrossFit': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'MMA & Boxing': 'bg-red-600/10 text-red-500 border-red-600/20',
  'Cardio Blast': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

export default function Schedule() {
  const { ref, isInView } = useInView(0.05);

  const today = useMemo(() => {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1;
  }, []);

  return (
    <section id="schedule" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 divider-glow" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-500 font-heading text-sm tracking-[0.3em] uppercase mb-4 block">Weekly Schedule</span>
          <h2 className="section-heading mb-4">Class <span className="gradient-text">Timetable</span></h2>
          <p className="section-subheading mx-auto">Plan your week. Show up. Put in the work. Results follow.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <div className="min-w-[800px]">
            <div className="grid grid-cols-9 gap-px mb-2">
              <div className="p-3 text-xs font-heading tracking-wider uppercase text-gray-500">Time</div>
              <div className="p-3 text-xs font-heading tracking-wider uppercase text-gray-500">Class</div>
              <div className="p-3 text-xs font-heading tracking-wider uppercase text-gray-500">Trainer</div>
              {days.map((d, i) => (
                <div key={d} className={`p-3 text-center text-xs font-heading tracking-wider uppercase ${i === today ? 'text-neon-orange' : 'text-gray-500'}`}>
                  {d}
                  {i === today && <span className="block w-1.5 h-1.5 rounded-full bg-neon-orange mx-auto mt-1" />}
                </div>
              ))}
            </div>

            <div className="space-y-1">
              {schedule.map((row, ri) => (
                <motion.div
                  key={row.time}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: ri * 0.05 }}
                  className="grid grid-cols-9 gap-px glass-card rounded-lg overflow-hidden"
                >
                  <div className="p-3 font-mono text-sm text-gray-400 flex items-center">{row.time}</div>
                  <div className="p-3 flex items-center">
                    <span className={`text-xs px-2 py-1 rounded-md border font-medium ${classColors[row.cls] || 'bg-white/5 text-gray-400 border-white/10'}`}>
                      {row.cls}
                    </span>
                  </div>
                  <div className="p-3 text-sm text-gray-300 flex items-center">{row.trainer}</div>
                  {dayKeys.map((dk, di) => (
                    <div key={dk} className={`p-3 flex items-center justify-center ${di === today ? 'bg-white/[0.02]' : ''}`}>
                      {row[dk] ? (
                        <div className={`w-2 h-2 rounded-full ${di === today ? 'bg-neon-orange' : 'bg-accent-500/40'}`} />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-white/5" />
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
