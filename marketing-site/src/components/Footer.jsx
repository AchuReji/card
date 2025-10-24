export default function Footer() {
  return (
    <footer className="py-12">
      <div className="container-balanced flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 sm:flex-row">
        <p className="text-sm text-slate-500">© 2025 GrowthFlow. All rights reserved.</p>
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <a href="#services" className="hover:text-slate-900">Services</a>
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#pricing" className="hover:text-slate-900">Pricing</a>
        </nav>
      </div>
    </footer>
  );
}
