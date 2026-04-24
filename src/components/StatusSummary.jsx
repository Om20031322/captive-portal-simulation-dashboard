const toneClasses = {
  success: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
  danger: 'border-rose-400/30 bg-rose-500/10 text-rose-200',
  warning: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  neutral: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
};

function StatusSummary({ items }) {
  return (
    <section className="panel px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Live Status Summary</p>
          <h2 className="panel-title mt-1">Demo state at a glance</h2>
        </div>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
        {items.map((item) => (
          <div key={item.label} className="metric-card min-h-[92px] p-3.5">
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
            <p className="mt-2 text-sm font-semibold tracking-tight text-white sm:text-base">{item.value}</p>
            <div className={`status-pill mt-3 w-fit ${toneClasses[item.tone]}`}>
              <span
                className={`status-dot ${
                  item.tone === 'success'
                    ? 'bg-emerald-400'
                    : item.tone === 'danger'
                      ? 'bg-rose-400'
                      : item.tone === 'warning'
                        ? 'bg-amber-400'
                        : 'bg-sky-400'
                }`}
              />
              {item.tone}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatusSummary;
