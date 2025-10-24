import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'GrowthFlow doubled our qualified leads in under 90 days.',
    author: 'Ava Thompson',
    role: 'VP Growth, Acme SaaS',
  },
  {
    quote: 'They move fast and back every move with data. Highly recommended.',
    author: 'Liam Patel',
    role: 'Founder, DTC Brand',
  },
  {
    quote: 'Our CAC dropped 35% while revenue grew. That says it all.',
    author: 'Noah Kim',
    role: 'CMO, Fintech Co.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="container-balanced">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">What clients say</h2>
          <p className="mt-3 text-slate-600">Real results, real partners.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card p-6 text-left"
            >
              <p className="text-slate-800">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-slate-600">— {t.author}, {t.role}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
