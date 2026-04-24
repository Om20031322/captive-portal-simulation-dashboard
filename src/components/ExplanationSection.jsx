function ExplanationSection() {
  return (
    <section className="panel h-full p-5">
      <p className="eyebrow">Project Explanation</p>
      <h2 className="panel-title mt-2">How the simulation works</h2>

      <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="font-semibold text-white">What a captive portal is</h3>
          <p className="mt-2">
            A captive portal is a network access control mechanism often used in public WiFi
            environments. Before a client is fully authorized, the network can limit or redirect
            access until the user completes authentication or accepts usage terms.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="font-semibold text-white">How authentication affects access</h3>
          <p className="mt-2">
            In this coded simulation, UserPC begins in an unauthenticated state. The router ACL
            enforces a deny rule, so the portal server is shown as blocked. Once the login action is
            simulated, the ACL flips to permit and the user traffic path becomes allowed.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="font-semibold text-white">How ACL-based filtering is modeled</h3>
          <p className="mt-2">
            The dashboard imitates policy-driven routing decisions with frontend state only. There
            is no real switching, routing, authentication server, backend, or packet inspection.
            Instead, React state updates drive the device cards, ACL table, topology coloring, and
            event log to reflect how a public WiFi access system might behave.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ExplanationSection;
