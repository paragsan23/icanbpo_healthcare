import { CalendarCheck, ChevronDown, ClipboardCheck, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function NavItem({ to, children }) {
  return (
    <NavLink to={to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-bold transition ${isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-50 hover:text-brand-700"}`}>
      {children}
    </NavLink>
  );
}

function MegaMenu({ label, items }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 hover:text-brand-700" aria-haspopup="true">
        {label} <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div className="invisible absolute left-0 top-full w-[680px] translate-y-3 rounded-lg border border-slate-200 bg-white p-4 opacity-0 shadow-premium transition group-hover:visible group-hover:translate-y-2 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-2 group-focus-within:opacity-100">
        <div className="grid grid-cols-2 gap-3">
          {items.map(({ title, path, description, icon: Icon = ClipboardCheck }) => (
            <Link key={title} to={path} className="rounded-lg border border-slate-100 p-4 transition hover:border-brand-200 hover:bg-brand-50">
              <div className="flex gap-3">
                <span className="icon-chip h-10 w-10"><Icon size={20} aria-hidden="true" /></span>
                <span>
                  <span className="block font-extrabold text-ink">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{description}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileNav({ services, industries }) {
  return (
    <div className="border-t border-slate-200 bg-white lg:hidden">
      <div className="container-page grid gap-2 py-4">
        {[
          ["/", "Home"],
          ["/services", "Services"],
          ...services.map((item) => [item.path, item.title]),
          ["/industries", "Industries"],
          ...industries.map((item) => [item.path, item.title]),
          ["/about", "About Us"],
          ["/case-studies", "Case Studies"],
          ["/careers", "Careers"],
          ["/contact", "Contact"]
        ].map(([path, label]) => (
          <Link key={path} to={path} className="rounded-lg px-4 py-3 text-sm font-bold text-slate-700 hover:bg-brand-50">{label}</Link>
        ))}
      </div>
    </div>
  );
}

export function Navbar({ logoUrl, services, industries, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 shadow-line backdrop-blur-2xl">
      <nav className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="iCAN BPO home">
          <img src={logoUrl} alt="iCAN BPO" className="h-11 w-auto object-contain" />
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          <NavItem to="/">Home</NavItem>
          <MegaMenu label="Services" items={services.map((item) => ({ ...item, description: item.summary }))} />
          <MegaMenu label="Industries" items={industries.map((item) => ({ ...item, description: item.summary }))} />
          <NavItem to="/about">About Us</NavItem>
          <NavItem to="/case-studies">Case Studies</NavItem>
          <NavItem to="/careers">Careers</NavItem>
          <NavItem to="/contact">Contact</NavItem>
        </div>
        <div className="hidden lg:block">
          <Link to="/contact" className="btn-primary">Request Consultation <CalendarCheck size={17} aria-hidden="true" /></Link>
        </div>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {menuOpen && <MobileNav services={services} industries={industries} />}
    </header>
  );
}
