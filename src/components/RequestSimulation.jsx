const toneClasses = {
  success: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
  danger: 'border-rose-400/30 bg-rose-500/10 text-rose-200',
  neutral: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
};

function RequestSimulation({ requestStatus, onRequest }) {
  return (
    <section className="panel h-full p-4 sm:p-5">
      <p className="eyebrow">Request Simulation Panel</p>
      <h2 className="panel-title mt-1">Probe portal reachability</h2>

      <div className={`mt-4 rounded-3xl border px-4 py-4 ${toneClasses[requestStatus.tone]}`}>
        <p className="text-xs uppercase tracking-[0.18em]">Current request status</p>
        <p className="mt-2 text-sm font-semibold leading-6">{requestStatus.label}</p>
      </div>

      <button
        type="button"
        onClick={onRequest}
        className="mt-4 w-full rounded-2xl border border-sky-400/30 bg-sky-500/15 px-4 py-3 text-sm font-semibold text-sky-100 transition hover:border-sky-300/50 hover:bg-sky-500/25 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
      >
        Send Request to Portal Server
      </button>
    </section>
  );
}

export default RequestSimulation;
