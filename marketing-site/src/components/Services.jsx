import { motion } from 'framer-motion';
import { LuSearch, LuChartLine, LuMegaphone, LuSparkles } from 'react-icons/lu';

const services = [
  {
    icon: LuSearch,
    title: 'SEO & Content',
    desc: 'Technical SEO, keyword research, and content that ranks and converts.',
  },
  {
    icon: LuMegaphone,
    title: 'Paid Social',
    desc: 'High-performing creatives and audience strategies across Meta, TikTok, and more.',
  },
  {
    icon: LuChartLine,
    title: 'Performance Ads',
    desc: 'Smart bidding and funnel strategies for Google, YouTube, and Display.',
  },
  {
    icon: LuSparkles,
    title: 'Conversion Optimization',
    desc: 'Landing page testing and analytics to turn clicks into customers.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container-balanced">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">What we do</h2>
          <p className="mt-3 text-slate-600">Full-funnel growth services designed to work together.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card p-6 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-sky-100 p-3 text-sky-700">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
              </div>
              <p className="mt-3 text-slate-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
