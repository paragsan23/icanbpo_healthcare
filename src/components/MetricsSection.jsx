export function MetricsSection({ metrics }) {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="grid gap-4 rounded-lg bg-[linear-gradient(135deg,#000000_0%,#555555_62%,#e9720b_100%)] p-6 text-white shadow-premium sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {metrics.map(([value, label]) => (
            <div key={label} className="border-white/10 py-4 sm:border-l sm:pl-6 first:border-l-0 first:pl-0">
              <p className="text-4xl font-extrabold">{value}</p>
              <p className="mt-2 text-sm font-medium text-slate-200">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
