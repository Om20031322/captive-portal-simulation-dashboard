import { useEffect, useMemo, useRef, useState } from 'react';

const terminalIntro = [
  'Router CLI simulation ready.',
  'Type "help" to view supported commands.',
];

const denyCommand = 'access-list 100 deny ip host 192.168.1.10 host 192.168.2.100';
const permitCommand = 'access-list 100 permit ip host 192.168.1.10 host 192.168.2.100';

const commandList = [
  'help',
  'clear',
  'show status',
  'show acl',
  'enable',
  'configure terminal',
  'exit',
  'end',
  'login userpc',
  'logout userpc',
  denyCommand,
  permitCommand,
];

const modePromptMap = {
  user: 'GatewayRouter>',
  privileged: 'GatewayRouter#',
  config: 'GatewayRouter(config)#',
};

function RouterTerminal({
  aclState,
  isAuthenticated,
  portalReachable,
  userAccess,
  onAclChange,
  onLogin,
  onLogout,
}) {
  const [mode, setMode] = useState('user');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [outputLines, setOutputLines] = useState(() =>
    terminalIntro.map((line, index) => ({
      id: `boot-${index}`,
      text: line,
      kind: 'system',
    }))
  );

  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);
  const historyDraftRef = useRef('');
  const prompt = modePromptMap[mode];

  const supportedCommands = useMemo(
    () => [
      'Commands:',
      ...commandList.map((command) => `- ${command}`),
    ],
    []
  );

  useEffect(() => {
    terminalBodyRef.current?.scrollTo({
      top: terminalBodyRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [outputLines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const appendLines = (lines) => {
    const entries = lines.map((line) => ({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...line,
    }));

    setOutputLines((current) => [...current, ...entries]);
  };

  const handleClearTerminal = () => {
    setOutputLines([]);
    inputRef.current?.focus();
  };

  const printStatus = () => {
    appendLines([
      { text: 'Simulation status:', kind: 'output' },
      {
        text: `Authentication status : ${isAuthenticated ? 'Authenticated' : 'Not Authenticated'}`,
        kind: 'output',
      },
      { text: `ACL state             : ${aclState}`, kind: 'output' },
      { text: `Access state          : ${userAccess}`, kind: 'output' },
      {
        text: `Portal reachability   : ${portalReachable ? 'Reachable' : 'Blocked'}`,
        kind: 'output',
      },
    ]);
  };

  const printAcl = () => {
    appendLines([
      { text: 'ACL 100:', kind: 'output' },
      { text: `UserPC -> PortalServer : ${aclState}`, kind: 'output' },
      { text: 'AdminPC -> PortalServer : PERMIT', kind: 'output' },
    ]);
  };

  const executeCommand = (rawCommand) => {
    const command = rawCommand.trim();

    if (!command) {
      appendLines([{ text: prompt, kind: 'prompt' }]);
      return;
    }

    appendLines([{ text: `${prompt} ${command}`, kind: 'command' }]);

    const normalizedCommand = command.toLowerCase();

    if (normalizedCommand === 'help') {
      appendLines(supportedCommands.map((line) => ({ text: line, kind: 'output' })));
      return;
    }

    if (normalizedCommand === 'clear') {
      setOutputLines([]);
      return;
    }

    if (normalizedCommand === 'show status') {
      printStatus();
      return;
    }

    if (normalizedCommand === 'show acl') {
      printAcl();
      return;
    }

    if (normalizedCommand === 'enable') {
      if (mode === 'user') {
        setMode('privileged');
        appendLines([{ text: 'Entered privileged EXEC mode.', kind: 'system' }]);
        return;
      }

      appendLines([{ text: '% Invalid command', kind: 'error' }]);
      return;
    }

    if (normalizedCommand === 'configure terminal') {
      if (mode === 'privileged') {
        setMode('config');
        appendLines([{ text: 'Enter configuration commands, one per line.', kind: 'system' }]);
        return;
      }

      appendLines([{ text: '% Invalid command', kind: 'error' }]);
      return;
    }

    if (normalizedCommand === 'exit') {
      if (mode === 'config') {
        setMode('privileged');
        appendLines([{ text: 'Exited configuration mode.', kind: 'system' }]);
        return;
      }

      if (mode === 'privileged') {
        setMode('user');
        appendLines([{ text: 'Exited to user EXEC mode.', kind: 'system' }]);
        return;
      }

      appendLines([{ text: '% Invalid command', kind: 'error' }]);
      return;
    }

    if (normalizedCommand === 'end') {
      if (mode !== 'privileged') {
        setMode('privileged');
      }

      appendLines([{ text: 'Returned to privileged EXEC mode.', kind: 'system' }]);
      return;
    }

    if (normalizedCommand === 'login userpc') {
      onLogin();
      appendLines([{ text: 'UserPC authentication simulated successfully.', kind: 'output' }]);
      return;
    }

    if (normalizedCommand === 'logout userpc') {
      onLogout();
      appendLines([{ text: 'UserPC session terminated. Access revoked.', kind: 'output' }]);
      return;
    }

    if (normalizedCommand === denyCommand) {
      if (mode !== 'config') {
        appendLines([{ text: '% Invalid command', kind: 'error' }]);
        return;
      }

      onAclChange('DENY');
      appendLines([{ text: 'ACL 100 updated: deny rule applied to UserPC.', kind: 'output' }]);
      return;
    }

    if (normalizedCommand === permitCommand) {
      if (mode !== 'config') {
        appendLines([{ text: '% Invalid command', kind: 'error' }]);
        return;
      }

      onAclChange('PERMIT');
      appendLines([{ text: 'ACL 100 updated: permit rule applied to UserPC.', kind: 'output' }]);
      return;
    }

    appendLines([{ text: '% Invalid command', kind: 'error' }]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const command = input.trim();

    if (command) {
      setHistory((current) => [...current, command]);
    }

    executeCommand(input);
    setInput('');
    setHistoryIndex(-1);
    historyDraftRef.current = '';
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();

      if (!history.length) {
        return;
      }

      if (historyIndex === -1) {
        historyDraftRef.current = input;
      }

      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(historyIndex - 1, 0);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (!history.length || historyIndex === -1) {
        return;
      }

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput(historyDraftRef.current);
        return;
      }

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }
  };

  return (
    <section className="panel overflow-hidden p-0">
      <div className="flex flex-col items-start justify-between gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
        <div>
          <p className="eyebrow">Router CLI Terminal</p>
          <h2 className="panel-title mt-1">Controlled command simulation</h2>
        </div>
        <button
          type="button"
          onClick={handleClearTerminal}
          className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200 transition hover:border-emerald-400/40 hover:bg-white/10"
        >
          Clear Terminal
        </button>
      </div>

      <div className="border-t border-white/5 bg-slate-900/60 px-4 py-2.5 sm:px-5">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
          Modes: user, privileged, config
        </p>
      </div>

      <div className="bg-[#0f172a] p-3.5 sm:p-4">
        <div className="rounded-[24px] border border-emerald-400/15 bg-slate-950 shadow-[0_0_24px_rgba(15,23,42,0.45)]">
          <div
            ref={terminalBodyRef}
            className="max-h-[330px] min-h-[260px] space-y-2 overflow-y-auto px-3 py-4 font-mono text-[0.82rem] leading-6 text-emerald-100 sm:px-5 sm:text-sm"
          >
            {outputLines.map((line) => (
              <p
                key={line.id}
                className={`break-words animate-terminalLine ${
                  line.kind === 'command'
                    ? 'text-white'
                    : line.kind === 'error'
                      ? 'text-rose-300'
                      : line.kind === 'system'
                        ? 'text-emerald-300'
                        : line.kind === 'prompt'
                          ? 'text-slate-300'
                          : 'text-emerald-100'
                }`}
              >
                {line.text}
              </p>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-stretch gap-2 border-t border-emerald-400/10 bg-slate-950/90 px-3 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-5"
          >
            <span className="shrink-0 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-sm text-emerald-300 sm:max-w-none">
              {prompt}
            </span>
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck="false"
                className="w-full border-none bg-transparent pr-4 font-mono text-sm text-white outline-none placeholder:text-slate-500"
                placeholder="Enter a supported command"
              />
              <span className="pointer-events-none absolute right-0 top-1/2 h-4 w-2 -translate-y-1/2 bg-emerald-300 animate-terminalCursor" />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default RouterTerminal;
