import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa6';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute -bottom-10 -right-10 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl" />
      </div>

      <div className="container-balanced">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm">
            <img src="/img/waving-hand.png" alt="Hi" className="h-4 w-4" />
            We grow brands with data
          </p>
          <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Scale your reach with a modern digital marketing partner
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-slate-600">
            SEO, social media, and performance ads — expertly orchestrated to increase traffic, leads, and conversions. Transparent reporting, fast iteration, real results.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#cta" className="btn-primary">
              Get a free strategy session <FaArrowRight />
            </a>
            <a href="#pricing" className="btn-secondary">View pricing</a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 opacity-80">
            <img src="/img/instagram.png" alt="Instagram" className="h-8 w-auto" />
            <img src="/img/pinterest.png" alt="Pinterest" className="h-8 w-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
