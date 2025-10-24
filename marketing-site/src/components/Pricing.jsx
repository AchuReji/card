import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';

const tiers = [
  {
    name: 'Starter',
    price: '$1,500/mo',
    features: ['SEO essentials', '1 channel (social or ads)', 'Monthly report'],
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$3,500/mo',
    features: ['SEO + content', 'Paid social + search', 'Weekly growth sprints'],
    highlighted: true,
  },
  {
    name: 'Scale',
    price: '$6,500/mo',
    features: ['Full-funnel team', 'Creative production', 'Experimentation roadmap'],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="container-balanced">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple pricing</h2>
          <p className="mt-3 text-slate-600">Pick a plan that matches your stage.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`card p-6 ${t.highlighted ? 'ring-2 ring-sky-400' : ''}`}
            >
              <h3 className="text-lg font-semibold text-slate-900">{t.name}</h3>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">{t.price}</p>
              <ul className="mt-4 space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-700">
                    <LuCheck className="h-5 w-5 text-emerald-600" /> {f}
                  </li>
                ))}
              </ul>
              <a href="#cta" className="btn-primary mt-6 inline-flex">Choose {t.name}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
