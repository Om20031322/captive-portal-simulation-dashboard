const toneClasses = {
  info: 'border-sky-400/20 bg-sky-500/10 text-sky-100',
  success: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-100',
  warning: 'border-amber-400/20 bg-amber-500/10 text-amber-100',
  danger: 'border-rose-400/20 bg-rose-500/10 text-rose-100',
};

function ActivityLog({ logs }) {
  return (
    <section className="panel h-full p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Activity Log / Event Timeline</p>
          <h2 className="panel-title mt-1">Realtime monitoring feed</h2>
        </div>
        <p className="status-pill border-white/10 bg-white/5 text-slate-300">{logs.length} events</p>
      </div>

      <div className="mt-4 max-h-[280px] space-y-2.5 overflow-y-auto pr-2">
        {logs.map((log) => (
          <article
            key={log.id}
            className={`rounded-3xl border p-3.5 animate-slideIn ${toneClasses[log.tone]}`}
          >
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <div className="flex min-w-0 gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-current opacity-80" />
                <p className="min-w-0 text-sm font-semibold leading-5">{log.message}</p>
              </div>
              <time className="shrink-0 text-[0.68rem] uppercase tracking-[0.18em] text-white/65">
                {log.timestamp}
              </time>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ActivityLog;
