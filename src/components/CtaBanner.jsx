import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function CtaBanner() {
  return (
    <section className="pb-24">
      <div className="container-page">
        <div className="rounded-lg bg-[linear-gradient(135deg,#000000_0%,#555555_64%,#e9720b_100%)] p-8 text-white shadow-premium lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-5xl">Ready to map your BPO opportunity?</h2>
              <p className="mt-4 max-w-2xl text-slate-200">Request a consultation and get a practical view of scope, ramp plan, KPIs, and expected outcomes.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-brand-700">
              Request Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
