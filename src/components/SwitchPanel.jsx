function SwitchPanel() {
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Demo Notes</p>
          <h2 className="panel-title mt-1">Quick context</h2>
        </div>
        <span className="status-pill border-emerald-400/20 bg-emerald-500/10 text-emerald-200">
          UI-only simulation
        </span>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
          <p className="text-[0.64rem] uppercase tracking-[0.18em] text-slate-400">Traffic flow</p>
          <p className="mt-2 text-sm text-slate-200">
            UserPC traffic is controlled by the router ACL while AdminPC remains trusted.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
          <p className="text-[0.64rem] uppercase tracking-[0.18em] text-slate-400">Demo focus</p>
          <p className="mt-2 text-sm text-slate-200">
            Use the terminal or controls to change ACL state, then probe portal reachability.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SwitchPanel;
