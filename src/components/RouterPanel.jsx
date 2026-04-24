function RouterPanel({ aclState }) {
  const userPermit = aclState === 'PERMIT';
  const routerTone = userPermit
    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
    : 'border-amber-400/25 bg-amber-500/10 text-amber-200';

  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Infrastructure Summary</p>
          <h2 className="panel-title mt-1">Router and switch status</h2>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="metric-card min-h-[96px] p-3.5">
          <p className="text-[0.64rem] uppercase tracking-[0.22em] text-slate-400">Gateway Router</p>
          <div className={`status-pill mt-3 ${routerTone}`}>{aclState}</div>
          <p className="mt-2 text-sm text-slate-300">Interface Up</p>
        </div>
        <div className="metric-card min-h-[96px] p-3.5">
          <p className="text-[0.64rem] uppercase tracking-[0.22em] text-slate-400">Access Switch</p>
          <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <span className="status-dot bg-emerald-400" />
            Forwarding Active
          </div>
          <p className="mt-2 text-sm text-slate-300">2 endpoints connected</p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/45">
        <div className="hidden grid-cols-[1fr_1.1fr_auto] gap-4 bg-white/5 px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:grid sm:grid-cols-[1.1fr_1.2fr_0.8fr]">
          <span>Source</span>
          <span>Destination</span>
          <span>Action</span>
        </div>

        {[
          {
            source: 'UserPC',
            destination: 'Portal Server',
            action: aclState,
            tone: userPermit ? 'text-emerald-300 bg-emerald-500/10' : 'text-rose-300 bg-rose-500/10',
          },
          {
            source: 'AdminPC',
            destination: 'Portal Server',
            action: 'PERMIT',
            tone: 'text-emerald-300 bg-emerald-500/10',
          },
        ].map((row) => (
          <div
            key={row.source}
            className="grid gap-2 border-t border-white/10 px-4 py-4 text-sm text-slate-200 sm:grid-cols-[1.1fr_1.2fr_0.8fr] sm:items-center sm:gap-4"
          >
            <span className="font-medium text-slate-100">
              <span className="mr-2 text-[0.68rem] uppercase tracking-[0.18em] text-slate-500 sm:hidden">
                Source
              </span>
              {row.source}
            </span>
            <span className="text-slate-300">
              <span className="mr-2 text-[0.68rem] uppercase tracking-[0.18em] text-slate-500 sm:hidden">
                Destination
              </span>
              {row.destination}
            </span>
            <span
              className={`w-fit rounded-full px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${row.tone}`}
            >
              <span className="mr-2 text-slate-500 sm:hidden">Action</span>
              {row.action}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RouterPanel;
