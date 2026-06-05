import { useScrollProgress } from '../hooks/useAnimations';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px]">
      <div
        className="h-full bg-gradient-to-r from-neon-orange via-accent-500 to-neon-red transition-all duration-150"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
