import { ArrowRight } from "lucide-react";

export function FormField({ label, name, type = "text" }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50/60 px-4 text-sm outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-brand-100" />
    </div>
  );
}

export function LeadForm({ title = "Get a workflow review", button = "Request Consultation" }) {
  return (
    <form className="card border-brand-100 shadow-premium" aria-label={title}>
      <h2 className="text-xl font-extrabold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Tell us where volume, backlog, or quality risk is slowing your operation.</p>
      <div className="mt-5 grid gap-4">
        <FormField label="Work email" name="email" type="email" />
        <FormField label="Company" name="company" />
        <FormField label="Primary workflow" name="workflow" />
      </div>
      <button type="submit" className="btn-primary mt-5 w-full">{button} <ArrowRight size={18} /></button>
      <p className="mt-3 text-center text-xs font-semibold text-muted">Response within one business day.</p>
    </form>
  );
}

export function ContactForm() {
  return (
    <form className="card border-brand-100 shadow-premium" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="First name" name="firstName" />
        <FormField label="Last name" name="lastName" />
        <FormField label="Work email" name="workEmail" type="email" />
        <FormField label="Company" name="companyName" />
      </div>
      <div className="mt-5">
        <label className="text-sm font-semibold text-slate-700" htmlFor="message">How can we help?</label>
        <textarea id="message" className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-brand-100" rows="6" />
      </div>
      <button className="btn-primary mt-6" type="submit">Request Consultation <ArrowRight size={18} /></button>
    </form>
  );
}
