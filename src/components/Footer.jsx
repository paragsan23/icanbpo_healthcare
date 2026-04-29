import { Link } from "react-router-dom";

export function Footer({ logoUrl, services, industries }) {
  const columns = [
    ["Services", services.map((item) => [item.title, item.path])],
    ["Company", [["About Us", "/about"], ["Case Studies", "/case-studies"], ["Careers", "/careers"], ["Contact", "/contact"]]],
    ["Industries", industries.map((item) => [item.title, item.path])]
  ];

  return (
    <footer className="bg-slate-950 text-white">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <img src={logoUrl} alt="iCAN BPO" className="h-12 w-auto rounded bg-white p-1" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">Enterprise healthcare BPO services for payers, providers, insurance teams, and billing companies.</p>
          <div className="mt-5 grid gap-2 text-sm text-slate-300"><span>hello@icanbpo.com</span><span>+1 (888) 420-ICAN</span></div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map(([title, links]) => (
            <div key={title}>
              <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-orange-200">{title}</h2>
              <div className="mt-4 grid gap-3">
                {links.map(([label, path]) => <Link key={label} to={path} className="text-sm font-semibold text-slate-300 transition hover:text-white">{label}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
