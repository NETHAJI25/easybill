import { useState } from "react";
import "./dashboard.css";

/* ═══════════════════════════════════════
   SVG Icon Components (Lucide-inspired)
   ═══════════════════════════════════════ */

const Icon = ({ children, size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

const IconHome = (p) => (
  <Icon {...p}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></Icon>
);

const IconFileText = (p) => (
  <Icon {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></Icon>
);

const IconPlusCircle = (p) => (
  <Icon {...p}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></Icon>
);

const IconUsers = (p) => (
  <Icon {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>
);

const IconPackage = (p) => (
  <Icon {...p}><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></Icon>
);

const IconCreditCard = (p) => (
  <Icon {...p}><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></Icon>
);

const IconBarChart = (p) => (
  <Icon {...p}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></Icon>
);

const IconSearch = (p) => (
  <Icon {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></Icon>
);

const IconBell = (p) => (
  <Icon {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></Icon>
);

const IconPlus = (p) => (
  <Icon {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Icon>
);

const IconTrendingUp = (p) => (
  <Icon {...p}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></Icon>
);

const IconTrendingDown = (p) => (
  <Icon {...p}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" /></Icon>
);

const IconDollarSign = (p) => (
  <Icon {...p}><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></Icon>
);

const IconArrowRight = (p) => (
  <Icon {...p}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></Icon>
);

const IconClock = (p) => (
  <Icon {...p}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Icon>
);

const IconSettings = (p) => (
  <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></Icon>
);

const IconSend = (p) => (
  <Icon {...p}><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></Icon>
);

const IconCheckCircle = (p) => (
  <Icon {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></Icon>
);

const IconAlertCircle = (p) => (
  <Icon {...p}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></Icon>
);

const IconUser = (p) => (
  <Icon {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>
);


/* ═══════════════════════════════════════
   Data
   ═══════════════════════════════════════ */

const stats = [
  { label: "Total Revenue", value: "₹2,45,800", change: "+12.5%", up: true, sub: "this month", iconType: "revenue" },
  { label: "Invoices Sent", value: "184", change: "+8.2%", up: true, sub: "this month", iconType: "invoices" },
  { label: "Pending Amount", value: "₹38,200", change: "-4.1%", up: false, sub: "overdue", iconType: "pending" },
  { label: "Customers", value: "312", change: "+3.8%", up: true, sub: "total active", iconType: "customers" },
];

const recentInvoices = [
  { id: "INV-1084", customer: "Ravi Stores", amount: "₹12,400", status: "Paid", date: "04 Jun 2026" },
  { id: "INV-1083", customer: "Metro Mart", amount: "₹8,750", status: "Pending", date: "03 Jun 2026" },
  { id: "INV-1082", customer: "Sri Traders", amount: "₹5,200", status: "Paid", date: "02 Jun 2026" },
  { id: "INV-1081", customer: "Lakshmi Textiles", amount: "₹21,000", status: "Overdue", date: "01 Jun 2026" },
  { id: "INV-1080", customer: "Vel Enterprises", amount: "₹9,300", status: "Paid", date: "30 May 2026" },
  { id: "INV-1079", customer: "Anbu Electronics", amount: "₹4,600", status: "Pending", date: "29 May 2026" },
];

const navItems = [
  { icon: IconHome, label: "Dashboard" },
  { icon: IconFileText, label: "Invoices" },
  { icon: IconPlusCircle, label: "New Invoice" },
  { icon: IconUsers, label: "Customers" },
  { icon: IconPackage, label: "Products" },
  { icon: IconCreditCard, label: "Payments" },
  { icon: IconBarChart, label: "Reports" },
  { icon: IconSettings, label: "Settings" },
];

const quickActions = [
  { icon: IconFileText, label: "Create Invoice", color: "#6366F1", bg: "#EEF2FF" },
  { icon: IconUser, label: "Add Customer", color: "#10B981", bg: "#ECFDF5" },
  { icon: IconPackage, label: "Add Product", color: "#F59E0B", bg: "#FFFBEB" },
  { icon: IconCreditCard, label: "Record Payment", color: "#EC4899", bg: "#FDF2F8" },
  { icon: IconBarChart, label: "View Reports", color: "#8B5CF6", bg: "#F5F3FF" },
];

const timelineData = [
  { text: <>Invoice <strong>INV-1084</strong> paid by Ravi Stores</>, time: "2 min ago", dotType: "success" },
  { text: <>New invoice <strong>INV-1085</strong> created</>, time: "15 min ago", dotType: "primary" },
  { text: <>Payment reminder sent to <strong>Lakshmi Textiles</strong></>, time: "1 hour ago", dotType: "warning" },
  { text: <>Customer <strong>Metro Mart</strong> updated profile</>, time: "3 hours ago", dotType: "accent" },
  { text: <>Invoice <strong>INV-1081</strong> marked overdue</>, time: "5 hours ago", dotType: "danger" },
];

const bars = [65, 80, 55, 90, 70, 85, 60, 95, 75, 88, 72, 91];
const barValues = ["₹65K", "₹80K", "₹55K", "₹90K", "₹70K", "₹85K", "₹60K", "₹95K", "₹75K", "₹88K", "₹72K", "₹91K"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const statIcons = {
  revenue: IconDollarSign,
  invoices: IconSend,
  pending: IconClock,
  customers: IconUsers,
};


/* ═══════════════════════════════════════
   Greeting Helper
   ═══════════════════════════════════════ */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function getFormattedDate() {
  const d = new Date();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${days[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')} ${monthNames[d.getMonth()]} ${d.getFullYear()}`;
}


/* ═══════════════════════════════════════
   Dashboard Component
   ═══════════════════════════════════════ */
export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const [hoveredBar, setHoveredBar] = useState(null);

  return (
    <div className="dashboard-layout">

      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar__pattern" />
        <div className="sidebar__glow" />

        {/* Logo */}
        <div className="sidebar__logo">
          <div className="sidebar__logo-inner">
            <div className="sidebar__logo-icon">E</div>
            <span className="sidebar__logo-text">EasyBill</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar__nav">
          <div className="sidebar__section-label">Main Menu</div>
          {navItems.map((item) => {
            const NavIcon = item.icon;
            const isActive = active === item.label;
            return (
              <div
                key={item.label}
                className={`sidebar__nav-item ${isActive ? "sidebar__nav-item--active" : ""}`}
                onClick={() => setActive(item.label)}
              >
                <NavIcon className="sidebar__nav-icon" size={18} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>

        {/* User */}
        <div className="sidebar__user">
          <div className="sidebar__user-inner">
            <div className="sidebar__user-avatar">S</div>
            <div>
              <div className="sidebar__user-name">Sakthivel</div>
              <div className="sidebar__user-role">Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main">

        {/* Topbar */}
        <header className="topbar">
          <div className="topbar__left">
            <div className="topbar__title">Dashboard</div>
            <div className="topbar__date">{getFormattedDate()}</div>
          </div>
          <div className="topbar__right">
            <div className="topbar__search">
              <IconSearch className="topbar__search-icon" size={16} />
              <input
                className="topbar__search-input"
                placeholder="Search invoices, customers..."
              />
            </div>
            <button className="topbar__btn-primary">
              <IconPlus size={16} />
              New Invoice
            </button>
            <div className="topbar__notification">
              <IconBell className="topbar__notification-icon" size={18} />
              <div className="topbar__notification-dot" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="content">

          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div className="welcome-banner__mesh" />
            <div className="welcome-banner__pattern" />
            <div className="welcome-banner__content">
              <div>
                <div className="welcome-banner__greeting">
                  {getGreeting()}, Sakthivel 👋
                </div>
                <div className="welcome-banner__sub">
                  Here's what's happening with your business today
                </div>
              </div>
              <div className="welcome-banner__illustration">
                <div className="welcome-banner__stat-pill">
                  <div className="welcome-banner__stat-pill-value">₹2.4L</div>
                  <div className="welcome-banner__stat-pill-label">Revenue</div>
                </div>
                <div className="welcome-banner__stat-pill">
                  <div className="welcome-banner__stat-pill-value">184</div>
                  <div className="welcome-banner__stat-pill-label">Invoices</div>
                </div>
                <div className="welcome-banner__stat-pill">
                  <div className="welcome-banner__stat-pill-value">98%</div>
                  <div className="welcome-banner__stat-pill-label">Paid Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {stats.map((s, i) => {
              const StatIcon = statIcons[s.iconType];
              return (
                <div key={i} className="stat-card">
                  <div className="stat-card__shimmer" />
                  <div className={`stat-card__corner stat-card__corner--${s.iconType}`} />
                  <div className="stat-card__header">
                    <div className={`stat-card__icon stat-card__icon--${s.iconType}`}>
                      <StatIcon size={20} />
                    </div>
                    <span className="stat-card__label">{s.label}</span>
                  </div>
                  <div className="stat-card__value">{s.value}</div>
                  <div className="stat-card__footer">
                    <span className={`stat-card__badge ${s.up ? "stat-card__badge--up" : "stat-card__badge--down"}`}>
                      {s.up ? <IconTrendingUp size={12} /> : <IconTrendingDown size={12} />}
                      {s.change}
                    </span>
                    <span className="stat-card__sub">{s.sub}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chart + Quick Actions */}
          <div className="two-col-grid">

            {/* Bar Chart */}
            <div className="chart-card">
              <div className="chart-card__header">
                <div>
                  <div className="chart-card__title">Revenue Overview</div>
                  <div className="chart-card__subtitle">Monthly billing — 2026</div>
                </div>
                <div className="chart-card__year">2026</div>
              </div>
              <div className="chart-bars">
                {bars.map((h, i) => (
                  <div key={i} className="chart-bar-col">
                    <div className="chart-bar-container">
                      <div
                        className={`chart-bar ${i === 5 || hoveredBar === i ? "chart-bar--active" : "chart-bar--default"}`}
                        style={{
                          height: `${h}%`,
                          animationDelay: `${0.3 + i * 0.06}s`,
                        }}
                        onMouseEnter={() => setHoveredBar(i)}
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        <div className="chart-bar__tooltip">{barValues[i]}</div>
                      </div>
                    </div>
                    <div className="chart-bar-label">{months[i]}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <div className="quick-actions__title">Quick Actions</div>
              <div className="quick-actions__subtitle">Common tasks</div>
              {quickActions.map((a, i) => {
                const ActionIcon = a.icon;
                return (
                  <div key={i} className="quick-action-item">
                    <div
                      className="quick-action-item__icon"
                      style={{ background: a.bg, color: a.color }}
                    >
                      <ActionIcon size={18} />
                    </div>
                    <span className="quick-action-item__label">{a.label}</span>
                    <IconArrowRight className="quick-action-item__arrow" size={16} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Invoices + Timeline */}
          <div className="bottom-grid">

            {/* Recent Invoices Table */}
            <div className="invoices-card">
              <div className="invoices-card__header">
                <div>
                  <div className="invoices-card__title">Recent Invoices</div>
                  <div className="invoices-card__subtitle">Last 6 transactions</div>
                </div>
                <button className="invoices-card__view-all">View all</button>
              </div>
              <table className="invoices-table">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((inv, i) => (
                    <tr key={i}>
                      <td className="invoices-table__id">{inv.id}</td>
                      <td className="invoices-table__customer">{inv.customer}</td>
                      <td className="invoices-table__amount">{inv.amount}</td>
                      <td>
                        <span className={`status-badge status-badge--${inv.status.toLowerCase()}`}>
                          <span className="status-badge__dot" />
                          {inv.status}
                        </span>
                      </td>
                      <td className="invoices-table__date">{inv.date}</td>
                      <td>
                        <button className="invoices-table__view-btn">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Activity Timeline */}
            <div className="timeline-card">
              <div className="timeline-card__header">
                <div className="timeline-card__title">Activity</div>
                <div className="timeline-card__live">
                  <div className="timeline-card__live-dot" />
                  Live
                </div>
              </div>
              <div className="timeline-card__subtitle">Recent activity feed</div>
              <div className="timeline-list">
                {timelineData.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <div className={`timeline-item__dot timeline-item__dot--${item.dotType}`} />
                    <div className="timeline-item__text">{item.text}</div>
                    <div className="timeline-item__time">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}