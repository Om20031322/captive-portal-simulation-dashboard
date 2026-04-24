function Header() {
  return (
    <header className="panel relative overflow-hidden px-4 py-4 sm:px-6 sm:py-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_top,_rgba(34,197,94,0.14),_transparent_24%),radial-gradient(circle_at_left_bottom,_rgba(56,189,248,0.16),_transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />

      <div className="relative flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <p className="eyebrow">University Networking Project</p>
            <span className="status-pill border-sky-400/20 bg-sky-500/10 text-sky-100">
              <span className="status-dot bg-sky-400" />
              Presentation-ready simulation
            </span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-2xl font-bold tracking-tight text-white sm:text-[2.4rem] xl:text-[2.9rem] xl:leading-[1.03]">
            Captive Portal Simulation Dashboard
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
            React-based captive portal and ACL simulation focused on authentication flow, policy
            changes, and router-side command control for live demo use.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[420px]">
          <div className="metric-card p-3.5">
            <p className="text-[0.64rem] uppercase tracking-[0.24em] text-slate-400">Environment</p>
            <p className="mt-2 text-base font-semibold text-white">Local Simulation</p>
          </div>
          <div className="metric-card p-3.5">
            <p className="text-[0.64rem] uppercase tracking-[0.24em] text-slate-400">Access Model</p>
            <p className="mt-2 text-base font-semibold text-white">ACL Enforcement</p>
          </div>
          <div className="metric-card p-3.5">
            <p className="text-[0.64rem] uppercase tracking-[0.24em] text-slate-400">Frontend Stack</p>
            <p className="mt-2 text-base font-semibold text-white">React + Vite</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
