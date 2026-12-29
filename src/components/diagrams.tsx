import type { WorkMetric, WorkVisual } from "../data/work";

function MetricChips({ metrics }: { metrics: WorkMetric[] }) {
  return (
    <ul className="viz-metrics">
      {metrics.map((metric) => (
        <li key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </li>
      ))}
    </ul>
  );
}

function FleetDiagram({ metrics }: { metrics: WorkMetric[] }) {
  return (
    <div
      className="viz fleet-viz"
      role="img"
      aria-label="Loop from a shared fleet of 20 autonomous coding agents through a verification fleet and post-deployment golden sets into a self-diagnostic fleet"
    >
      <div className="fleet-map">
        <div className="fleet-node node-agents">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="16" cy="18" r="5" />
            <circle cx="28" cy="16" r="5" />
            <circle cx="22" cy="28" r="5" />
            <circle cx="34" cy="28" r="4" />
            <circle cx="12" cy="30" r="3.5" />
          </svg>
          <b>20 Coding Agents</b>
        </div>
        <div className="fleet-node node-harness">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 8 38 14v10c0 9-6.2 14.6-14 17-7.8-2.4-14-8-14-17V14Z" />
            <path d="m17 24 5 5 10-11" />
          </svg>
          <b>Verification Fleet</b>
        </div>
        <div className="fleet-node node-golden">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect x="12" y="10" width="24" height="28" rx="4" />
            <path d="M18 20h12M18 26h12M18 32h8" />
          </svg>
          <b>Golden Sets</b>
        </div>
        <div className="fleet-node node-repair">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 12a12 12 0 1 1-8.4 3.4" />
            <path d="M16 8v8h8" />
            <circle cx="24" cy="24" r="3" />
          </svg>
          <b>Self-Diagnostic Fleet</b>
        </div>
        <svg className="fleet-arrow arrow-right" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h12M13 7l5 5-5 5" />
        </svg>
        <svg className="fleet-arrow arrow-down" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v12M7 13l5 5 5-5" />
        </svg>
        <svg className="fleet-arrow arrow-left" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H7M11 7l-5 5 5 5" />
        </svg>
        <svg className="fleet-arrow arrow-up" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V7M7 12l5-5 5 5" />
        </svg>
      </div>
      <MetricChips metrics={metrics} />
    </div>
  );
}

function CostDiagram({ metrics }: { metrics: WorkMetric[] }) {
  const bars = [
    { x: 22, h: 124, label: ">$10k/mo", sub: "API tokens", tone: "start" },
    { x: 122, h: 92, label: "2x H100", sub: "Dedicated GPUs", tone: "mid" },
    { x: 222, h: 64, label: "Scale to zero", sub: "Cloud GPUs", tone: "mid" },
    { x: 322, h: 42, label: "Serverless", sub: "Open-weight", tone: "end" },
  ];

  return (
    <div className="viz cost-viz">
      <svg
        className="cost-chart"
        viewBox="0 0 400 176"
        role="img"
        aria-label="Step-down chart from more than $10,000 a month in API tokens, through 2x H100 and scale-to-zero GPUs, to serverless open-weight inference"
      >
        <line x1="16" y1="148" x2="384" y2="148" className="chart-base" />
        {bars.map((bar) => (
          <rect
            key={bar.label}
            className={`cost-bar cost-bar-${bar.tone}`}
            x={bar.x}
            y={148 - bar.h}
            width="56"
            height={bar.h}
            rx="8"
          />
        ))}
        <path className="cost-trend" d="M50 24 L150 56 L250 84 L350 106" />
      </svg>
      <ol className="cost-labels">
        {bars.map((bar) => (
          <li key={bar.label}>
            <b>{bar.label}</b>
            <span>{bar.sub}</span>
          </li>
        ))}
      </ol>
      <MetricChips metrics={metrics} />
    </div>
  );
}

function BillingDiagram({ metrics }: { metrics: WorkMetric[] }) {
  return (
    <div className="viz billing-viz">
      <svg
        className="billing-art"
        viewBox="0 0 480 168"
        role="img"
        aria-label="Flow from 10 enterprise third-party sellers into a billing engine handling 2.5 million transactions a day, then to 3 warehouses in the U.S. and India"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={`a${i}`} className="seller-dot" cx={28 + i * 18} cy="58" r="7" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={`b${i}`} className="seller-dot" cx={28 + i * 18} cy="86" r="7" />
        ))}
        <path className="flow-line" d="M118 72 H168" />
        <path className="flow-head" d="M162 66 l10 6 -10 6" />
        <rect className="engine" x="176" y="34" width="128" height="76" rx="16" />
        <path className="engine-line" d="M196 58 h88 M196 72 h64 M196 86 h76" />
        <path className="flow-line" d="M312 72 H358" />
        <path className="flow-head" d="M352 66 l10 6 -10 6" />
        <g className="warehouse" transform="translate(372 42)">
          <path d="M4 28 V14 L18 4 L32 14 V28 Z" />
          <path d="M14 28 v-8 h8 v8" />
        </g>
        <g className="warehouse" transform="translate(412 54)">
          <path d="M4 28 V14 L18 4 L32 14 V28 Z" />
          <path d="M14 28 v-8 h8 v8" />
        </g>
        <g className="warehouse" transform="translate(392 92)">
          <path d="M4 28 V14 L18 4 L32 14 V28 Z" />
          <path d="M14 28 v-8 h8 v8" />
        </g>
      </svg>
      <ol className="billing-labels">
        <li>
          <b>10</b>
          <span>Enterprise sellers</span>
        </li>
        <li>
          <b>2.5M/day</b>
          <span>Billing engine</span>
        </li>
        <li>
          <b>3</b>
          <span>Warehouses, U.S. and India</span>
        </li>
      </ol>
      <MetricChips metrics={metrics} />
    </div>
  );
}

function TelemetryDiagram({ metrics }: { metrics: WorkMetric[] }) {
  const line =
    "M0 78 C 24 78, 36 70, 56 72 S 92 88, 116 74 S 150 58, 176 70 S 210 86, 232 74 L 258 112 L 284 46 S 312 70, 344 66 S 392 78, 440 68";

  return (
    <div className="viz telemetry-viz">
      <div className="wave-wrap">
        <svg
          className="wave-chart"
          viewBox="0 0 440 140"
          role="img"
          aria-label="Telemetry waveform across 1B plus rows with a marked equipment fault"
        >
          <g className="wave-grid">
            <line x1="0" y1="28" x2="440" y2="28" />
            <line x1="0" y1="64" x2="440" y2="64" />
            <line x1="0" y1="100" x2="440" y2="100" />
          </g>
          <path className="wave-fill" d={`${line} L 440 140 L 0 140 Z`} />
          <path className="wave-line" d={line} />
          <line className="wave-mark" x1="258" y1="18" x2="258" y2="124" />
          <circle className="wave-pulse" cx="258" cy="112" r="6" />
          <circle className="wave-dot" cx="258" cy="112" r="5" />
        </svg>
        <span className="wave-tag">Fault</span>
        <span className="wave-rows">1 billion+ rows</span>
      </div>
      <MetricChips metrics={metrics} />
    </div>
  );
}

export function WorkDiagram({
  visual,
  metrics,
}: {
  visual: WorkVisual;
  metrics: WorkMetric[];
}) {
  if (visual === "fleet") return <FleetDiagram metrics={metrics} />;
  if (visual === "cost") return <CostDiagram metrics={metrics} />;
  if (visual === "billing") return <BillingDiagram metrics={metrics} />;
  return <TelemetryDiagram metrics={metrics} />;
}
