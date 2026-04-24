function AuthPanel({ credentials, isAuthenticated, onFieldChange, onLogin, onLogout, onReset }) {
  return (
    <section className="panel p-4 sm:p-5">
      <p className="eyebrow">Authentication / Control Panel</p>
      <h2 className="panel-title mt-1">Session controls</h2>

      <div className="info-strip mt-4 flex flex-wrap items-center gap-3">
        <span className="status-pill border-white/10 bg-white/5 text-slate-200">
          <span className={`status-dot ${isAuthenticated ? 'bg-emerald-400' : 'bg-rose-400'}`} />
          {isAuthenticated ? 'Session active' : 'Session idle'}
        </span>
        <span className="text-sm text-slate-400">
          Login enables UserPC traffic; logout restores the deny rule.
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Username</span>
          <input
            type="text"
            value={credentials.username}
            onChange={(event) => onFieldChange('username', event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50 focus:ring-2 focus:ring-sky-500/20"
            placeholder="student.user"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Password</span>
          <input
            type="password"
            value={credentials.password}
            onChange={(event) => onFieldChange('password', event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50 focus:ring-2 focus:ring-sky-500/20"
            placeholder="portal-demo"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onLogin}
          disabled={isAuthenticated}
          className="rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 disabled:cursor-not-allowed disabled:bg-emerald-800/35 disabled:text-emerald-200/55"
        >
          Login
        </button>
        <button
          type="button"
          onClick={onLogout}
          disabled={!isAuthenticated}
          className="rounded-2xl bg-rose-500 px-4 py-3 text-sm font-semibold text-rose-950 transition hover:bg-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30 disabled:cursor-not-allowed disabled:bg-rose-900/35 disabled:text-rose-200/55"
        >
          Logout
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/40 hover:bg-white/10"
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default AuthPanel;
