// The four animated mini UIs inside the service cards. Static markup only: the motion is
// added by <BentoMotion /> (client), which finds these elements by their class names.
import LogoMark from '@/components/ui/LogoMark';

const chatSteps = [
  'Read 48 tickets from the help desk',
  'Grouped them into 3 themes',
  'Drafted 12 replies for review',
  'Posted a summary to #support',
];

const rows = [
  ['#1193', 'Northwind', 'Paid', true],
  ['#1194', 'Acme Co.', 'Review', false],
  ['#1195', 'Globex', 'Paid', true],
];

const pipeSteps = ['Commit', 'Test', 'Build', 'Deploy'];

const scores = [
  [99, 'Speed'],
  [100, 'Access'],
  [100, 'SEO'],
];

function ChatMock() {
  return (
    <div className="mock mock--chat">
      <div className="chat__head mono">
        <span className="chat__bot">
          <LogoMark />
        </span>
        Support agent<span className="chat__live">running</span>
      </div>
      <div className="chat__msg">Summarise yesterday&apos;s support tickets and draft replies.</div>
      <ol className="chat__steps">
        {chatSteps.map((step) => (
          <li key={step}>
            <span className="tick" />
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function TableMock() {
  return (
    <div className="mock mock--table">
      <div className="tbar">
        <span className="tbar__search mono">Search orders…</span>
        <span className="tbar__btn mono">Export</span>
      </div>
      <div className="tr th">
        <span>Order</span>
        <span>Client</span>
        <span>Status</span>
      </div>
      {rows.map(([order, client, status, ok]) => (
        <div className="tr" key={order}>
          <span>{order}</span>
          <span>{client}</span>
          <span className={ok ? 'pill pill--ok' : 'pill'}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function PipeMock() {
  return (
    <div className="mock mock--pipe">
      <div className="pipe__head mono">
        <span className="pipe__branch">main</span>
        <span>a3f9c2</span>
        <span className="pipe__env">production</span>
      </div>
      <div className="pipe__track">
        <span className="pipe__line">
          <i className="pipe__bar" />
        </span>
        <ol className="pipe__steps">
          {pipeSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div className="pipe__log mono">
        <span>✓ 218 tests</span>
        <span>4m 12s</span>
        <span className="pipe__ok">● deployed</span>
      </div>
    </div>
  );
}

function ScoresMock() {
  return (
    <div className="mock mock--scores">
      <div className="mini-browser">
        <i />
        <i />
        <i />
        <span className="mono">yourstore.com</span>
      </div>
      <div className="scores">
        {scores.map(([score, label]) => (
          <div className="ring" data-score={score} key={label}>
            <svg viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="19" />
              <circle className="ring__v" cx="22" cy="22" r="19" />
            </svg>
            <b>{score}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const serviceMocks = {
  ai: ChatMock,
  sw: TableMock,
  pe: PipeMock,
  web: ScoresMock,
};
