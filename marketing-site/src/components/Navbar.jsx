import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#features', label: 'Features' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#pricing', label: 'Pricing' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="container-balanced mt-4">
        <div className="card flex items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-block h-8 w-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              <span className="text-gradient">GrowthFlow</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-slate-600 hover:text-slate-900 font-medium">
                {link.label}
              </a>
            ))}
            <a href="#cta" className="btn-primary">Get started</a>
          </div>

          <button className="md:hidden" aria-label="Open menu" onClick={() => setIsOpen(true)}>
            <FiMenu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="ml-auto h-full w-80 bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-8 w-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400" />
                  <span className="text-lg font-bold">GrowthFlow</span>
                </div>
                <button aria-label="Close menu" onClick={() => setIsOpen(false)}>
                  <FiX className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-slate-700 text-lg"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#cta" className="btn-primary justify-center" onClick={() => setIsOpen(false)}>
                  Get started
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
