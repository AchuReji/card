import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';

const bullets = [
  'Weekly reporting with clear KPIs',
  'Creative and copy that matches your voice',
  'Rapid experiments to find winners fast',
  'End-to-end funnel analytics',
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="container-balanced grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">Why us</p>
          <h2 className="mt-3 text-pretty text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Data-first approach, creative excellence
          </h2>
          <p className="mt-3 text-slate-600">
            We combine performance marketing tactics with brand-building storytelling. Every decision is backed by data, and every asset is crafted to resonate.
          </p>
          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <LuCheck className="mt-1 h-5 w-5 text-emerald-600" />
                <span className="text-slate-700">{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="card relative overflow-hidden p-0">
            <img src="/img/profile-pic-1.png" alt="Team" className="h-80 w-full object-cover" />
          </div>
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-emerald-300/30 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
