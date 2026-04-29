import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ServiceCardGrid({ services }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => <ServiceCard key={service.key} service={service} />)}
    </div>
  );
}

export function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Link to={service.path} className="premium-card group block">
      <span className="icon-chip"><Icon size={24} /></span>
      <h3 className="mt-6 text-lg font-extrabold">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
      <span className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-700">Learn more <ArrowRight size={16} /></span>
    </Link>
  );
}
