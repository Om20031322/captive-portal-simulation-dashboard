const toneMap = {
  success: {
    stroke: '#22c55e',
    glow: 'drop-shadow-[0_0_12px_rgba(34,197,94,0.45)]',
    dot: '#86efac',
  },
  danger: {
    stroke: '#ef4444',
    glow: 'drop-shadow-[0_0_12px_rgba(239,68,68,0.45)]',
    dot: '#fca5a5',
  },
  neutral: {
    stroke: '#38bdf8',
    glow: 'drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]',
    dot: '#7dd3fc',
  },
};

function Node({ title, subtitle, x, y, tone }) {
  const classes =
    tone === 'success'
      ? 'border-emerald-400/30 bg-emerald-500/10 shadow-[0_12px_32px_rgba(16,185,129,0.12)]'
      : tone === 'danger'
        ? 'border-rose-400/30 bg-rose-500/10 shadow-[0_12px_32px_rgba(239,68,68,0.12)]'
        : 'border-sky-400/30 bg-sky-500/10 shadow-[0_12px_32px_rgba(56,189,248,0.12)]';

  return (
    <div
      className={`absolute w-40 max-w-[42vw] -translate-x-1/2 -translate-y-1/2 rounded-[22px] border px-4 py-3.5 shadow-lg backdrop-blur-md transition duration-300 ${classes}`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <p className="text-sm font-semibold tracking-tight text-white">{title}</p>
      <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-slate-300">{subtitle}</p>
    </div>
  );
}

function TrafficDot({ path, tone, delay }) {
  return (
    <circle r="5" fill={toneMap[tone].dot}>
      <animateMotion dur="5s" repeatCount="indefinite" path={path} begin={delay} />
    </circle>
  );
}

function Link({ path, tone }) {
  return (
    <path
      d={path}
      fill="none"
      stroke={toneMap[tone].stroke}
      strokeWidth="5"
      strokeLinecap="round"
      className={`animate-dash ${toneMap[tone].glow}`}
      strokeDasharray="14 12"
    />
  );
}

function TopologyMap({ aclState, isAuthenticated, portalReachable }) {
  const userTone = portalReachable ? 'success' : 'danger';
  const routerTone = aclState === 'PERMIT' ? 'success' : 'neutral';
  const portalTone = portalReachable ? 'success' : 'neutral';
  const mobileFlowCards = [
    {
      title: 'UserPC',
      subtitle: isAuthenticated ? 'Authenticated client' : 'Unauthenticated client',
      tone: userTone,
    },
    {
      title: 'Access Switch',
      subtitle: 'Forwarding active',
      tone: 'neutral',
    },
    {
      title: 'Gateway Router',
      subtitle: `ACL ${aclState}`,
      tone: routerTone,
    },
    {
      title: 'Portal Server',
      subtitle: portalReachable ? 'Reachable service' : 'Authentication service',
      tone: portalTone,
    },
  ];

  const routes = {
    user: 'M 132 168 C 220 168, 228 196, 308 196 S 454 196, 522 196 S 670 196, 740 168',
    admin: 'M 132 360 C 220 360, 228 236, 308 236 S 454 236, 522 236 S 670 236, 740 360',
    spine: 'M 308 196 L 308 236 M 522 196 L 522 236',
  };

  return (
    <section className="relative min-h-[440px] rounded-[24px] border border-white/5 bg-slate-950/50 p-3 sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Network Topology Visualization</p>
          <h2 className="panel-title mt-2">Captive portal traffic simulation map</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            UserPC and AdminPC converge through the switch and router, where ACL state determines
            portal reachability.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          <span className="status-pill border-rose-400/25 bg-rose-500/10 text-rose-200">
            <span className="status-dot bg-rose-400" />
            Blocked path
          </span>
          <span className="status-pill border-emerald-400/25 bg-emerald-500/10 text-emerald-200">
            <span className="status-dot bg-emerald-400" />
            Allowed path
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:hidden">
        {mobileFlowCards.map((card, index) => (
          <div key={card.title} className="relative">
            <div className="rounded-[22px] border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold tracking-tight text-white">{card.title}</p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-slate-300">
                    {card.subtitle}
                  </p>
                </div>
                <span
                  className={`status-pill ${
                    card.tone === 'success'
                      ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                      : card.tone === 'danger'
                        ? 'border-rose-400/25 bg-rose-500/10 text-rose-200'
                        : 'border-sky-400/25 bg-sky-500/10 text-sky-200'
                  }`}
                >
                  {card.tone}
                </span>
              </div>
            </div>
            {index < mobileFlowCards.length - 1 ? (
              <div className="mx-auto h-6 w-px bg-gradient-to-b from-sky-400/40 to-transparent" />
            ) : null}
          </div>
        ))}

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate-400">Traffic state</p>
              <span
                className={`status-pill ${
                  portalReachable
                    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                    : 'border-rose-400/25 bg-rose-500/10 text-rose-200'
                }`}
              >
                {portalReachable ? 'Permitted' : 'Blocked'}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-200">
              {portalReachable
                ? 'UserPC traffic is currently permitted through the gateway router to the portal server.'
                : 'UserPC remains blocked by the gateway router until the simulation applies a permit state.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 backdrop-blur-xl">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-slate-400">User path</p>
              <p className={`mt-2 text-sm font-semibold ${portalReachable ? 'text-emerald-200' : 'text-rose-200'}`}>
                {portalReachable ? 'Forwarding to portal' : 'Denied at router'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 backdrop-blur-xl">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-slate-400">Admin path</p>
              <p className="mt-2 text-sm font-semibold text-emerald-200">Always permitted</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-4 hidden aspect-[16/10] min-h-[360px] overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(2,6,23,0.99))] grid-overlay md:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.08),_transparent_42%)]" />
        <div className="absolute left-[35%] top-[19%] h-[44%] w-px bg-gradient-to-b from-transparent via-sky-400/20 to-transparent" />
        <div className="absolute left-[61%] top-[19%] h-[44%] w-px bg-gradient-to-b from-transparent via-sky-400/20 to-transparent" />

        <svg
          viewBox="0 0 860 520"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <Link path={routes.user} tone={userTone} />
          <Link path={routes.admin} tone="success" />
          <path
            d={routes.spine}
            fill="none"
            stroke={toneMap.neutral.stroke}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 10"
            className="opacity-80"
            filter="url(#softGlow)"
          />

          <TrafficDot path={routes.user} tone={userTone} delay="0s" />
          <TrafficDot path={routes.user} tone={userTone} delay="1.8s" />
          <TrafficDot path={routes.admin} tone="success" delay="0.6s" />
          <TrafficDot path={routes.admin} tone="success" delay="2.4s" />
        </svg>

        <Node
          title="UserPC"
          subtitle={isAuthenticated ? 'Authenticated Client' : 'Unauthenticated Client'}
          x={14}
          y={32}
          tone={userTone}
        />
        <Node title="AdminPC" subtitle="Trusted Client" x={14} y={69} tone="success" />
        <Node title="Access Switch" subtitle="Forwarding Active" x={40} y={42} tone="neutral" />
        <Node title="Gateway Router" subtitle={`ACL ${aclState}`} x={64} y={42} tone={routerTone} />
        <Node
          title="Portal Server"
          subtitle={portalReachable ? 'Reachable Service' : 'Authentication Service'}
          x={86}
          y={50}
          tone={portalTone}
        />

        <div className="absolute bottom-3 left-3 right-3 grid gap-3 lg:right-auto lg:w-[330px]">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate-400">Traffic state</p>
              <span
                className={`status-pill ${
                  portalReachable
                    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                    : 'border-rose-400/25 bg-rose-500/10 text-rose-200'
                }`}
              >
                {portalReachable ? 'Permitted' : 'Blocked'}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-200">
              {portalReachable
                ? 'UserPC traffic is currently permitted through the gateway router to the portal server.'
                : 'UserPC remains blocked by the gateway router until the simulation applies a permit state.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 backdrop-blur-xl">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-slate-400">User path</p>
              <p className={`mt-2 text-sm font-semibold ${portalReachable ? 'text-emerald-200' : 'text-rose-200'}`}>
                {portalReachable ? 'Forwarding to portal' : 'Denied at router'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 backdrop-blur-xl">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-slate-400">Admin path</p>
              <p className="mt-2 text-sm font-semibold text-emerald-200">Always permitted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopologyMap;
