import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section id="cta" className="py-24">
      <div className="container-balanced">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="card p-8 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ready to grow faster?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Book a free strategy session. We’ll review your funnel and share a 90-day roadmap.
          </p>
          <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <button type="submit" className="btn-primary">
              Get my plan
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
