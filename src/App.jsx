import { useMemo, useState } from 'react';
import ActivityLog from './components/ActivityLog';
import AuthPanel from './components/AuthPanel';
import DeviceCard from './components/DeviceCard';
import Header from './components/Header';
import RequestSimulation from './components/RequestSimulation';
import RouterPanel from './components/RouterPanel';
import RouterTerminal from './components/RouterTerminal';
import StatusSummary from './components/StatusSummary';
import SwitchPanel from './components/SwitchPanel';
import TopologyMap from './components/TopologyMap';

const makeTimestamp = () =>
  new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date());

const createLog = (message, tone = 'info') => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  message,
  tone,
  timestamp: makeTimestamp(),
});

const createInitialLogs = () => [
  createLog('UserPC connected to WiFi', 'info'),
  createLog('ACL policy initialized: DENY for UserPC traffic to Portal Server', 'danger'),
  createLog('AdminPC retained trusted access to Portal Server', 'success'),
];

const initialCredentials = {
  username: 'student.user',
  password: 'portal-demo',
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [aclState, setAclState] = useState('DENY');
  const [userAccess, setUserAccess] = useState('Blocked');
  const [portalReachable, setPortalReachable] = useState(false);
  const [credentials, setCredentials] = useState(initialCredentials);
  const [activityLogs, setActivityLogs] = useState(createInitialLogs);
  const [requestStatus, setRequestStatus] = useState({
    label: 'Awaiting request simulation',
    tone: 'neutral',
  });

  const simulationMode = isAuthenticated ? 'After Login' : 'Before Login';

  const addLog = (message, tone = 'info') => {
    setActivityLogs((current) => [createLog(message, tone), ...current]);
  };

  const setDeniedState = () => {
    setAclState('DENY');
    setUserAccess('Blocked');
    setPortalReachable(false);
  };

  const setPermittedState = () => {
    setAclState('PERMIT');
    setUserAccess('Allowed');
    setPortalReachable(true);
  };

  const handleFieldChange = (field, value) => {
    setCredentials((current) => ({ ...current, [field]: value }));
  };

  const handleLogin = () => {
    if (isAuthenticated) {
      return;
    }

    setIsAuthenticated(true);
    setPermittedState();
    setRequestStatus({
      label: 'Authentication complete. UserPC now has Portal Server access.',
      tone: 'success',
    });
    addLog(`User authentication successful for ${credentials.username || 'UserPC'}`, 'success');
    addLog('Router ACL updated to PERMIT for UserPC -> Portal Server', 'success');
    addLog('UserPC granted access to Portal Server', 'success');
  };

  const handleLogout = () => {
    if (!isAuthenticated) {
      return;
    }

    setIsAuthenticated(false);
    setDeniedState();
    setRequestStatus({
      label: 'UserPC session closed. Access restored to blocked state.',
      tone: 'danger',
    });
    addLog('User logged out from captive portal simulation', 'warning');
    addLog('Router ACL restored to DENY for UserPC -> Portal Server', 'danger');
    addLog('UserPC access to Portal Server blocked again', 'danger');
  };

  const handleReset = () => {
    setIsAuthenticated(false);
    setDeniedState();
    setCredentials(initialCredentials);
    setActivityLogs(createInitialLogs());
    setRequestStatus({
      label: 'Simulation reset to default captive portal state.',
      tone: 'neutral',
    });
  };

  const handleRequest = () => {
    addLog('UserPC attempted access to Portal Server', 'info');

    if (portalReachable) {
      setRequestStatus({
        label: 'Request allowed, Portal Server reachable',
        tone: 'success',
      });
      addLog('Request allowed by router ACL', 'success');
      addLog('Portal Server responded to UserPC request', 'success');
      return;
    }

    setRequestStatus({
      label: 'Request blocked by router ACL',
      tone: 'danger',
    });
    addLog('Access blocked by router ACL', 'danger');
  };

  const handleTerminalLogin = () => {
    setIsAuthenticated(true);
    setPermittedState();
    setRequestStatus({
      label: 'Terminal login granted UserPC access to the Portal Server.',
      tone: 'success',
    });
    addLog('UserPC authenticated via terminal.', 'success');
  };

  const handleTerminalLogout = () => {
    setIsAuthenticated(false);
    setDeniedState();
    setRequestStatus({
      label: 'Terminal logout revoked UserPC access and restored the deny rule.',
      tone: 'danger',
    });
    addLog('UserPC logged out. Access revoked.', 'warning');
  };

  const handleTerminalAclChange = (nextAclState) => {
    if (nextAclState === 'PERMIT') {
      setPermittedState();
      setRequestStatus({
        label: 'Router CLI applied a PERMIT rule. UserPC can now reach the Portal Server.',
        tone: 'success',
      });
      addLog('ACL updated: PERMIT rule applied. UserPC allowed.', 'success');
      return;
    }

    setDeniedState();
    setRequestStatus({
      label: 'Router CLI applied a DENY rule. UserPC traffic is blocked again.',
      tone: 'danger',
    });
    addLog('ACL updated: DENY rule applied. UserPC blocked.', 'danger');
  };

  const summaryItems = useMemo(
    () => [
      {
        label: 'Authentication Status',
        value: isAuthenticated ? 'Authenticated' : 'Not Authenticated',
        tone: isAuthenticated ? 'success' : 'danger',
      },
      {
        label: 'Access Status',
        value: userAccess,
        tone: userAccess === 'Allowed' ? 'success' : 'danger',
      },
      {
        label: 'Router ACL State',
        value: aclState,
        tone: aclState === 'PERMIT' ? 'success' : 'warning',
      },
      {
        label: 'Portal Reachability',
        value: portalReachable ? 'Reachable' : 'Blocked',
        tone: portalReachable ? 'success' : 'danger',
      },
      {
        label: 'Simulation Mode',
        value: simulationMode,
        tone: isAuthenticated ? 'success' : 'neutral',
      },
    ],
    [aclState, isAuthenticated, portalReachable, simulationMode, userAccess]
  );

  const deviceCards = [
    {
      name: 'UserPC',
      category: 'Endpoint',
      tone: isAuthenticated ? 'success' : 'danger',
      fields: [
        ['Connected', 'Yes'],
        ['Authentication Status', isAuthenticated ? 'Authenticated' : 'Not Authenticated'],
        ['Access Status', userAccess],
      ],
    },
    {
      name: 'AdminPC',
      category: 'Trusted Endpoint',
      tone: 'success',
      fields: [
        ['Connected', 'Yes'],
        ['Authentication Status', 'Trusted / Always Allowed'],
        ['Access Status', 'Allowed'],
      ],
    },
    {
      name: 'Access Switch',
      category: 'Layer 2 Infrastructure',
      tone: 'neutral',
      fields: [
        ['Port Status', 'Active'],
        ['Forwarding State', 'Enabled'],
        ['Connected Devices', '2'],
      ],
    },
    {
      name: 'Gateway Router',
      category: 'Layer 3 Policy Control',
      tone: aclState === 'PERMIT' ? 'success' : 'warning',
      fields: [
        ['Interface Status', 'Up'],
        ['ACL Policy', `${aclState} UserPC`],
        ['Policy Enforcement', 'Active'],
      ],
    },
    {
      name: 'Portal Server',
      category: 'Authentication Service',
      tone: portalReachable ? 'success' : 'neutral',
      fields: [
        ['Status', 'Online'],
        ['Reachability for UserPC', portalReachable ? 'Reachable' : 'Blocked'],
        ['Reachability for AdminPC', 'Reachable'],
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_transparent_35%)]" />

      <main className="mx-auto flex min-h-screen max-w-[1480px] flex-col gap-4 px-3 py-3 sm:px-5 sm:py-4 lg:px-6 xl:gap-5">
        <Header />

        <StatusSummary items={summaryItems} />

        <section className="panel-grid">
          <div className="col-span-12 flex flex-col gap-4 xl:col-span-8">
            <div className="panel grid-overlay overflow-hidden p-2.5 sm:p-4">
              <TopologyMap
                aclState={aclState}
                isAuthenticated={isAuthenticated}
                portalReachable={portalReachable}
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.35fr)]">
              <RequestSimulation requestStatus={requestStatus} onRequest={handleRequest} />

              <section className="panel p-4 sm:p-5">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="eyebrow">Device Snapshot</p>
                    <h2 className="panel-title mt-1">Core network roles</h2>
                  </div>
                  <span className="status-pill border-white/10 bg-white/5 text-slate-300">
                    5 devices
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {deviceCards.map((device) => (
                    <DeviceCard key={device.name} {...device} />
                  ))}
                </div>
              </section>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-5 xl:col-span-4">
            <RouterPanel aclState={aclState} />
            <RouterTerminal
              aclState={aclState}
              isAuthenticated={isAuthenticated}
              portalReachable={portalReachable}
              userAccess={userAccess}
              onAclChange={handleTerminalAclChange}
              onLogin={handleTerminalLogin}
              onLogout={handleTerminalLogout}
            />
            <AuthPanel
              credentials={credentials}
              isAuthenticated={isAuthenticated}
              onFieldChange={handleFieldChange}
              onLogin={handleLogin}
              onLogout={handleLogout}
              onReset={handleReset}
            />
            <SwitchPanel />
          </div>
        </section>

        <ActivityLog logs={activityLogs} />
      </main>
    </div>
  );
}

export default App;
