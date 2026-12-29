import { useMemo, useState } from "react";
import coverImage from "./assets/Sicurezza-informatica.png";

const initialEvents = [
  { id: 1, time: "15:42:18", source: "Firewall", event: "Connessioni anomale rilevate", severity: "Critical", ip: "192.168.1.45", status: "Nuovo" },
  { id: 2, time: "15:39:52", source: "Endpoint", event: "Tentativo di accesso non riuscito", severity: "High", ip: "10.0.0.24", status: "In analisi" },
  { id: 3, time: "15:35:10", source: "Server", event: "Modifica configurazione rilevata", severity: "Medium", ip: "10.0.0.12", status: "Nuovo" },
  { id: 4, time: "15:30:44", source: "Network", event: "Traffico insolito in uscita", severity: "High", ip: "192.168.1.80", status: "In analisi" },
  { id: 5, time: "15:26:03", source: "Endpoint", event: "Aggiornamento completato", severity: "Low", ip: "10.0.0.31", status: "Risolto" },
  { id: 6, time: "15:21:36", source: "Firewall", event: "Regola di rete aggiornata", severity: "Low", ip: "192.168.1.1", status: "Risolto" },
];

const systems = [
  { name: "Firewall principale", type: "Network Security", address: "192.168.1.1", status: "Online", load: 32 },
  { name: "Server applicativo", type: "Application Server", address: "10.0.0.12", status: "Online", load: 67 },
  { name: "Database PostgreSQL", type: "Database", address: "10.0.0.20", status: "Online", load: 48 },
  { name: "Endpoint workstation", type: "Endpoint", address: "10.0.0.31", status: "Warning", load: 82 },
];

const chartValues = [28, 38, 31, 48, 42, 63, 52, 72, 58, 81, 68, 91, 73, 84, 66, 78, 59, 70, 53, 65];

const navigation = [
  { label: "Overview", icon: "◫" },
  { label: "Threat Detection", icon: "⌁" },
  { label: "Network Monitor", icon: "◎" },
  { label: "System Monitor", icon: "▣" },
  { label: "Logs & Events", icon: "≡" },
];

function Icon({ children }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function SplashScreen({ onEnter }) {
  return (
    <div
      className="splash-screen"
      onClick={onEnter}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onEnter();
        }
      }}
      aria-label="Entra nel Cyber Security Monitoring"
    >
      <img
        src={coverImage}
        alt="Cyber Security Monitoring"
        className="splash-image"
      />

      <div className="splash-overlay">
        <div className="splash-content">
          <span className="splash-label">
            SECURITY OPERATIONS CENTER
          </span>

          <h1>
            CYBER SECURITY
            <br />
            <span>MONITORING</span>
          </h1>

          <p>
            Clicca in un punto qualsiasi per accedere alla dashboard
          </p>

          <span className="splash-button">
            DASHBOARD →
          </span>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-symbol">C</div>
        <div>
          <strong>Cyber<span>Security</span></strong>
          <small>MONITORING CENTER</small>
        </div>
      </div>

      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav">
        {navigation.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${active === item.label ? "active" : ""}`}
            onClick={() => setActive(item.label)}
          >
            <Icon>{item.icon}</Icon>
            <span>{item.label}</span>
            {item.label === "Threat Detection" && <i className="nav-count">4</i>}
          </button>
        ))}
      </nav>

      <div className="side-label tools-label">MANAGEMENT</div>
      <nav className="side-nav">
        <button className="nav-item" onClick={() => setActive("Reports")}>
          <Icon>▤</Icon><span>Reports</span>
        </button>
        <button className="nav-item" onClick={() => setActive("Settings")}>
          <Icon>⚙</Icon><span>Settings</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="profile">
          <div className="avatar">AD</div>
          <div className="profile-info">
            <strong>Security Admin</strong>
            <small>Administrator</small>
          </div>
          <span className="profile-menu">···</span>
        </div>
        <div className="version">CYBER MONITORING v1.0.0</div>
      </div>
    </aside>
  );
}

function Header({ active, onRefresh, refreshing }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-separator">/</span>
        <strong>{active}</strong>
      </div>
      <div className="topbar-actions">
        <div className="live-indicator"><span /> Monitoring active</div>
        <button className="icon-button" aria-label="Notifiche">♧<i /></button>
        <div className="topbar-divider" />
        <div className="top-user">
          <div className="avatar small-avatar">AD</div>
          <span>Admin</span>
        </div>
        <button className="mobile-refresh" onClick={onRefresh} disabled={refreshing}>
          ↻
        </button>
      </div>
    </header>
  );
}

function MetricCard({ label, value, change, icon, tone, description }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <div className={`metric-icon ${tone}`}>{icon}</div>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className={`metric-change ${tone}`}>{change}</span>
        <span>{description}</span>
      </div>
    </article>
  );
}

function ActivityChart({ refreshCount }) {
  const values = useMemo(
    () => chartValues.map((value, index) =>
      Math.max(12, Math.min(98, value + (refreshCount ? ((index * 7 + refreshCount * 11) % 17) - 8 : 0)))
    ),
    [refreshCount]
  );

  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 700;
    const y = 190 - value * 1.65;
    return `${x},${y}`;
  }).join(" ");

  const area = `0,190 ${points} 700,190`;

  return (
    <div className="chart-wrap">
      <div className="chart-legend">
        <span><i className="legend-dot blue-dot" /> Security events</span>
        <span><i className="legend-dot purple-dot" /> Threat activity</span>
      </div>
      <svg className="activity-chart" viewBox="0 0 700 220" preserveAspectRatio="none" role="img" aria-label="Grafico degli eventi di sicurezza">
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4388ff" stopOpacity=".25" />
            <stop offset="100%" stopColor="#4388ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 70, 115, 160, 190].map((y) => (
          <line key={y} x1="0" y1={y} x2="700" y2={y} className="chart-grid" />
        ))}
        <polygon points={area} fill="url(#chartFill)" />
        <polyline points={points} fill="none" stroke="#4388ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {values.map((value, index) => {
          if (index !== 11) return null;
          return <circle key={index} cx={(index / (values.length - 1)) * 700} cy={190 - value * 1.65} r="5" fill="#4388ff" stroke="#101b2c" strokeWidth="3" />;
        })}
      </svg>
      <div className="chart-labels">
        {["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"].map((time) => (
          <span key={time}>{time}</span>
        ))}
      </div>
    </div>
  );
}

function SeverityPanel() {
  const levels = [
    { name: "Critical", count: 8, percent: 18, color: "critical" },
    { name: "High", count: 17, percent: 38, color: "high" },
    { name: "Medium", count: 12, percent: 27, color: "medium" },
    { name: "Low", count: 8, percent: 17, color: "low" },
  ];

  return (
    <div className="severity-content">
      <div className="severity-donut">
        <div className="donut-center">
          <strong>45</strong>
          <span>Total alerts</span>
        </div>
      </div>
      <div className="severity-legend">
        {levels.map((level) => (
          <div className="severity-row" key={level.name}>
            <div className="severity-name">
              <i className={`severity-dot ${level.color}`} />
              <span>{level.name}</span>
            </div>
            <strong>{level.count}</strong>
            <div className="severity-track">
              <span className={level.color} style={{ width: `${level.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsTable({ events, onResolve }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = events.filter((event) => {
    const matchesQuery = `${event.source} ${event.event} ${event.ip}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || event.severity === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <section className="panel events-panel">
      <div className="panel-heading events-heading">
        <div>
          <h2>Recent Security Events</h2>
          <p>Ultime attività rilevate nell'infrastruttura</p>
        </div>
        <span className="event-counter">{filtered.length} eventi</span>
      </div>

      <div className="table-controls">
        <div className="search-box">
          <span>⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca eventi, IP, sorgenti..."
            aria-label="Cerca eventi"
          />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filtra per gravità">
          <option value="All">Tutte le gravità</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>TIME</th>
              <th>SOURCE</th>
              <th>EVENT</th>
              <th>SEVERITY</th>
              <th>IP ADDRESS</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((event) => (
              <tr key={event.id}>
                <td className="time-cell">{event.time}</td>
                <td>{event.source}</td>
                <td className="event-name">{event.event}</td>
                <td><span className={`severity-badge ${event.severity.toLowerCase()}`}>{event.severity}</span></td>
                <td className="ip-cell">{event.ip}</td>
                <td><span className={`status-text ${event.status === "Risolto" ? "resolved" : ""}`}>{event.status}</span></td>
                <td>
                  {event.status !== "Risolto" ? (
                    <button className="resolve-button" onClick={() => onResolve(event.id)}>Risolvi</button>
                  ) : <span className="done-mark">✓</span>}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="7" className="empty-state">Nessun evento corrispondente alla ricerca.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">Visualizzazione degli eventi disponibili · Dati dimostrativi</div>
    </section>
  );
}

function SystemsPanel() {
  return (
    <section className="panel systems-panel">
      <div className="panel-heading">
        <div>
          <h2>Monitored Systems</h2>
          <p>Stato dei dispositivi monitorati</p>
        </div>
        <button className="text-button">View all →</button>
      </div>
      <div className="systems-list">
        {systems.map((system) => (
          <div className="system-row" key={system.name}>
            <div className="system-icon">▣</div>
            <div className="system-info">
              <strong>{system.name}</strong>
              <span>{system.type} · {system.address}</span>
            </div>
            <div className="system-health">
              <div className="system-status">
                <i className={system.status === "Online" ? "online-dot" : "warning-dot"} />
                {system.status}
              </div>
              <div className="load-track">
                <span className={system.load > 75 ? "load-warning" : ""} style={{ width: `${system.load}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="systems-footer">
        <span><i className="online-dot" /> 3 Online</span>
        <span><i className="warning-dot" /> 1 Warning</span>
      </div>
    </section>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [entered, setEntered] = useState(false);
  const [events, setEvents] = useState(initialEvents);
  const [refreshCount, setRefreshCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshCount((count) => count + 1);
    window.setTimeout(() => setRefreshing(false), 600);
  };

  const resolveEvent = (id) => {
  setEvents((current) =>
    current.map((event) =>
      event.id === id ? { ...event, status: "Risolto" } : event
    )
  );
};

// SCHERMATA INIZIALE
if (!entered) {
  return (
    <SplashScreen
      onEnter={() => setEntered(true)}
    />
  );
}


  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} />

      <main className="main-area">
        <Header active={active} onRefresh={handleRefresh} refreshing={refreshing} />

        <div className="dashboard-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">SECURITY OPERATIONS CENTER</div>
              <h1>{active === "Overview" ? "Security Overview" : active}</h1>
              <p>Monitora lo stato della tua infrastruttura e analizza gli eventi di sicurezza.</p>
            </div>
            <div className="heading-actions">
              <span className="last-update">Ultimo aggiornamento: <strong>adesso</strong></span>
              <button className="refresh-button" onClick={handleRefresh} disabled={refreshing}>
                <span className={refreshing ? "rotate" : ""}>↻</span>
                {refreshing ? "Aggiornamento..." : "Aggiorna dati"}
              </button>
            </div>
          </div>

          <div className="overview-banner">
            <div className="banner-icon">✓</div>
            <div>
              <strong>Security monitoring operativo</strong>
              <span>La raccolta dimostrativa degli eventi è attiva. Alcuni alert richiedono attenzione.</span>
            </div>
            <span className="banner-status">SYSTEM ACTIVE</span>
          </div>

          <section className="metrics-grid">
            <MetricCard label="Total Security Events" value={1284 + refreshCount * 3} change="+12.8%" description="rispetto al periodo precedente" icon="⌁" tone="blue" />
            <MetricCard label="Active Threats" value={8 + (refreshCount % 3)} change="Richiede attenzione" description="minacce da analizzare" icon="⚠" tone="red" />
            <MetricCard label="Monitored Devices" value="24" change="3 online groups" description="dispositivi registrati" icon="▣" tone="purple" />
            <MetricCard label="System Availability" value="99.8%" change="+0.4%" description="disponibilità rilevata" icon="◉" tone="green" />
          </section>

          <div className="analytics-grid">
            <section className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h2>Security Activity</h2>
                  <p>Andamento degli eventi di sicurezza nel tempo</p>
                </div>
                <select className="period-select" defaultValue="24h" aria-label="Periodo grafico">
                  <option value="24h">Ultime 24 ore</option>
                  <option value="7d">Ultimi 7 giorni</option>
                  <option value="30d">Ultimi 30 giorni</option>
                </select>
              </div>
              <div className="chart-summary">
                <strong>{1284 + refreshCount * 3}</strong>
                <span>eventi registrati</span>
                <span className="summary-positive">↑ 12.8%</span>
              </div>
              <ActivityChart refreshCount={refreshCount} />
            </section>

            <section className="panel severity-panel">
              <div className="panel-heading">
                <div>
                  <h2>Threat Distribution</h2>
                  <p>Distribuzione per livello di gravità</p>
                </div>
                <button className="more-button" aria-label="Altre opzioni">···</button>
              </div>
              <SeverityPanel />
            </section>
          </div>

          <div className="details-grid">
            <EventsTable events={events} onResolve={resolveEvent} />
            <SystemsPanel />
          </div>

          <footer className="dashboard-footer">
            <span>© 2026 Cyber Security Monitoring</span>
            <span>Dashboard dimostrativa · Dati non provenienti da sistemi reali</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
