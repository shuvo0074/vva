/* Decorative product-style scenes. All names and figures inside them are examples. */

export function AssistMock() {
  return (
    <div className="mock mock-assist" aria-hidden="true">
      <div className="ui day">
        <b>Today</b>
        <p><i>9:00</i><span>Supplier call moved to 10:30</span></p>
        <p className="hot"><i>11:00</i><span>Client review, notes ready</span></p>
        <p><i>14:00</i><span>Proposal draft due</span></p>
      </div>
      <div className="ui done">
        <b>Handled for you</b>
        <p><Tick />42 emails sorted</p>
        <p><Tick />6 replies drafted</p>
        <p><Tick />Travel booked</p>
      </div>
    </div>
  );
}

export function BuildMock() {
  return (
    <div className="mock mock-build" aria-hidden="true">
      <div className="ui layer l1"><span>Database</span></div>
      <div className="ui layer l2"><span>API</span></div>
      <div className="ui layer l3">
        <span>App</span>
        <em /><em /><em />
        <strong />
      </div>
    </div>
  );
}

export function AutomateMock() {
  return (
    <div className="mock mock-automate" aria-hidden="true">
      <svg viewBox="0 0 320 260">
        <path className="wire" d="M60 60C130 60 110 130 160 130S250 60 262 60M160 130C210 130 200 206 262 206M60 200C120 200 110 130 160 130" />
        <path className="pulse" pathLength="100" d="M60 60C130 60 110 130 160 130S250 60 262 60" />
        <path className="pulse p2" pathLength="100" d="M60 200C120 200 110 130 160 130C210 130 200 206 262 206" />
      </svg>
      <span className="node n1">Email</span>
      <span className="node n2">Form</span>
      <span className="node core">AI</span>
      <span className="node n3">CRM</span>
      <span className="node n4">Your OK</span>
    </div>
  );
}

export function Tick() {
  return <svg className="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
