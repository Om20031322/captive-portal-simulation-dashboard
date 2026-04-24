const toneClasses = {
  success: 'border-emerald-400/25 bg-emerald-500/10',
  danger: 'border-rose-400/25 bg-rose-500/10',
  warning: 'border-amber-400/25 bg-amber-500/10',
  neutral: 'border-sky-400/25 bg-sky-500/10',
};

function DeviceCard({ name, category, fields, tone }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.035] p-3.5 animate-slideIn">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{category}</p>
          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">{name}</h3>
        </div>
        <div
          className={`rounded-full border px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${toneClasses[tone]}`}
        >
          {tone}
        </div>
      </div>

      <div className="mt-3 grid gap-2">
        {fields.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1.5 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-3"
          >
            <span className="text-xs text-slate-400">{label}</span>
            <span className="max-w-full text-left text-xs font-semibold text-slate-100 sm:max-w-[180px] sm:text-right sm:text-sm">
              {value}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default DeviceCard;
