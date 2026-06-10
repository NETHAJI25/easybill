import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Inventory from './Inventory';
import Billing from './Billing';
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

const IconBilly = (p) => (
  <svg width={p.size || 32} height={p.size ? (p.size * 1.3) : 42} viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <rect x="13" y="13" width="80" height="110" rx="12" fill="rgba(0,0,0,0.15)" />
    <rect x="10" y="10" width="80" height="110" rx="12" fill="white" stroke="var(--clr-primary)" strokeWidth="6" />
    <path d="M25 35H75" stroke="#94A3B8" opacity="0.6" strokeWidth="6" strokeLinecap="round" />
    <path d="M25 55H60" stroke="#94A3B8" opacity="0.6" strokeWidth="6" strokeLinecap="round" />
    <g className="billy-eyes" style={{ transformOrigin: "50px 80px" }}>
      <circle cx="35" cy="80" r="5" fill="#1E293B" />
      <circle cx="65" cy="80" r="5" fill="#1E293B" />
      <circle cx="33" cy="78" r="1.5" fill="white" />
      <circle cx="63" cy="78" r="1.5" fill="white" />
    </g>
    <path d="M42 95C46 100 54 100 58 95" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
    <circle cx="23" cy="86" r="4.5" fill="#F59E0B" opacity="0.4" />
    <circle cx="77" cy="86" r="4.5" fill="#F59E0B" opacity="0.4" />
  </svg>
);

const IconUser = (p) => (
  <Icon {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>
);

const IconSliders = (p) => (
  <Icon {...p}><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></Icon>
);

const IconX = (p) => (
  <Icon {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></Icon>
);

const IconBriefcase = (p) => (
  <Icon {...p}><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></Icon>
);

const IconPieChart = (p) => (
  <Icon {...p}><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></Icon>
);

const IconAlertOctagon = (p) => (
  <Icon {...p}><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></Icon>
);


/* ═══════════════════════════════════════
   Data
   ═══════════════════════════════════════ */

const availableKpis = [
  { id: "rev", label: "Total Revenue", value: "₹2,45,800", change: "+12.5%", up: true, sub: "this month", iconType: "revenue" },
  { id: "inv", label: "Invoices Sent", value: "184", change: "+8.2%", up: true, sub: "this month", iconType: "invoices" },
  { id: "pend", label: "Pending Amount", value: "₹38,200", change: "-4.1%", up: false, sub: "overdue", iconType: "pending" },
  { id: "cust", label: "Customers", value: "312", change: "+3.8%", up: true, sub: "total active", iconType: "customers" },
  { id: "exp", label: "Total Expenses", value: "₹1,12,400", change: "+2.4%", up: false, sub: "this month", iconType: "expenses" },
  { id: "prof", label: "Net Profit", value: "₹1,33,400", change: "+15.2%", up: true, sub: "this month", iconType: "profit" },
  { id: "fail", label: "Failed Payments", value: "3", change: "-1", up: true, sub: "last 7 days", iconType: "failed" },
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
  { text: <>Invoice <strong className="timeline-keyword" title="View details for INV-1084">INV-1084</strong> paid by <strong className="timeline-keyword" title="View customer profile: Ravi Stores">Ravi Stores</strong></>, time: "2 min ago", dotType: "success" },
  { text: <>New invoice <strong className="timeline-keyword" title="View details for INV-1085">INV-1085</strong> created</>, time: "15 min ago", dotType: "primary" },
  { text: <>Payment reminder sent to <strong className="timeline-keyword" title="View customer profile: Lakshmi Textiles">Lakshmi Textiles</strong></>, time: "1 hour ago", dotType: "warning" },
  { text: <>Subscription <strong className="timeline-keyword" title="View subscription details: Pro Plan">Pro Plan</strong> renewed</>, time: "2 hours ago", dotType: "info" },
  { text: <>Invoice <strong className="timeline-keyword" title="View details for INV-1081">INV-1081</strong> marked overdue</>, time: "5 hours ago", dotType: "danger" },
  { text: <>New customer <strong className="timeline-keyword" title="View customer profile: TechCorp">TechCorp</strong> added</>, time: "6 hours ago", dotType: "success" },
  { text: <>Supplier <strong className="timeline-keyword" title="View supplier profile: Global Traders">Global Traders</strong> updated pricing</>, time: "1 day ago", dotType: "primary" },
  { text: <>Product stock for <strong className="timeline-keyword" title="View product details: Wireless Mouse">Wireless Mouse</strong> running low</>, time: "1 day ago", dotType: "warning" },
  { text: <>Generated monthly report for <strong className="timeline-keyword" title="View report: May 2026">May 2026</strong></>, time: "2 days ago", dotType: "info" },
  { text: <>Refund of ₹2,500 processed for <strong className="timeline-keyword" title="View customer profile: ABC Enterprises">ABC Enterprises</strong></>, time: "3 days ago", dotType: "danger" },
];

const recentCustomers = [
  { id: "CUS-101", name: "Acme Corp", email: "billing@acme.co", billed: "₹1,25,000", status: "Active" },
  { id: "CUS-102", name: "Globex Inc", email: "finance@globex.com", billed: "₹84,000", status: "Active" },
  { id: "CUS-103", name: "Soylent", email: "hello@soylent.com", billed: "₹32,500", status: "Inactive" },
  { id: "CUS-104", name: "Initech", email: "accounts@initech.com", billed: "₹1,05,000", status: "Active" },
  { id: "CUS-105", name: "Umbrella Corp", email: "info@umbrella.co", billed: "₹45,000", status: "Pending" },
  { id: "CUS-106", name: "Stark Ind", email: "tony@stark.com", billed: "₹2,50,000", status: "Active" }
];

const recentSuppliers = [
  { id: "SUP-01", name: "Tech Solutions", category: "Hardware", balance: "₹12,500", status: "Paid" },
  { id: "SUP-02", name: "Office Depot", category: "Supplies", balance: "₹4,200", status: "Unpaid" },
  { id: "SUP-03", name: "Cloudways", category: "Software", balance: "₹8,500", status: "Paid" },
  { id: "SUP-04", name: "WeWork", category: "Real Estate", balance: "₹45,000", status: "Overdue" },
  { id: "SUP-05", name: "FedEx", category: "Logistics", balance: "₹3,100", status: "Paid" },
  { id: "SUP-06", name: "AWS", category: "Hosting", balance: "₹22,000", status: "Unpaid" }
];

const recentProducts = [
  { sku: "PRD-A1", name: "Pro Laptop", stock: 45, price: "₹85,000", status: "In Stock" },
  { sku: "PRD-A2", name: "Wireless Mouse", stock: 120, price: "₹1,500", status: "In Stock" },
  { sku: "PRD-B1", name: "4K Monitor", stock: 12, price: "₹24,000", status: "Low Stock" },
  { sku: "PRD-B2", name: "Mechanical Keyboard", stock: 0, price: "₹6,500", status: "Out of Stock" },
  { sku: "PRD-C1", name: "USB-C Hub", stock: 85, price: "₹2,200", status: "In Stock" },
  { sku: "PRD-C2", name: "Webcam 1080p", stock: 3, price: "₹4,500", status: "Low Stock" }
];

const reportTypes = [
  { id: "invoices", label: "Invoices" },
  { id: "customers", label: "Customers" },
  { id: "suppliers", label: "Suppliers" },
  { id: "products", label: "Products" }
];

const chartDataByYear = {
  "2026": [
    { month: "Jan", revenue: 65000, expenses: 42000, profit: 23000 },
    { month: "Feb", revenue: 80000, expenses: 45000, profit: 35000 },
    { month: "Mar", revenue: 55000, expenses: 38000, profit: 17000 },
    { month: "Apr", revenue: 90000, expenses: 48000, profit: 42000 },
    { month: "May", revenue: 70000, expenses: 44000, profit: 26000 },
    { month: "Jun", revenue: 85000, expenses: 46000, profit: 39000 },
    { month: "Jul", revenue: null, expenses: null, profit: null },
    { month: "Aug", revenue: null, expenses: null, profit: null },
    { month: "Sep", revenue: null, expenses: null, profit: null },
    { month: "Oct", revenue: null, expenses: null, profit: null },
    { month: "Nov", revenue: null, expenses: null, profit: null },
    { month: "Dec", revenue: null, expenses: null, profit: null },
  ],
  "2025": [
    { month: "Jan", revenue: 50000, expenses: 30000, profit: 20000 },
    { month: "Feb", revenue: 80000, expenses: 40000, profit: 40000 },
    { month: "Mar", revenue: 90000, expenses: 50000, profit: 40000 },
    { month: "Apr", revenue: 60000, expenses: 35000, profit: 25000 },
    { month: "May", revenue: 50000, expenses: 30000, profit: 20000 },
    { month: "Jun", revenue: 80000, expenses: 40000, profit: 40000 },
    { month: "Jul", revenue: 90000, expenses: 50000, profit: 40000 },
    { month: "Aug", revenue: 60000, expenses: 35000, profit: 25000 },
    { month: "Sep", revenue: 50000, expenses: 30000, profit: 20000 },
    { month: "Oct", revenue: 80000, expenses: 40000, profit: 40000 },
    { month: "Nov", revenue: 90000, expenses: 50000, profit: 40000 },
    { month: "Dec", revenue: 60000, expenses: 35000, profit: 25000 },
  ],
  "2024": [
    { month: "Jan", revenue: 38000, expenses: 25000, profit: 13000 },
    { month: "Feb", revenue: 41000, expenses: 28000, profit: 13000 },
    { month: "Mar", revenue: 44000, expenses: 29000, profit: 15000 },
    { month: "Apr", revenue: 48000, expenses: 31000, profit: 17000 },
    { month: "May", revenue: 45000, expenses: 30000, profit: 15000 },
    { month: "Jun", revenue: 50000, expenses: 34000, profit: 16000 },
    { month: "Jul", revenue: 52000, expenses: 35000, profit: 17000 },
    { month: "Aug", revenue: 55000, expenses: 37000, profit: 18000 },
    { month: "Sep", revenue: 53000, expenses: 36000, profit: 17000 },
    { month: "Oct", revenue: 58000, expenses: 39000, profit: 19000 },
    { month: "Nov", revenue: 60000, expenses: 40000, profit: 20000 },
    { month: "Dec", revenue: 64000, expenses: 42000, profit: 22000 },
  ]
};

const chartMetrics = [
  { id: "revenue", label: "Revenue", color: "#6366F1", stroke: "#4F46E5" },
  { id: "expenses", label: "Expenses", color: "#8B5CF6", stroke: "#7C3AED" },
  { id: "profit", label: "Net Profit", color: "#10B981", stroke: "#059669" }
];

const CustomTooltip = ({ active, payload, label, selectedYear }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="chart-tooltip">
        <div className="chart-tooltip__label">{label} {selectedYear}</div>
        <div className="chart-tooltip__value" style={{ color: data.stroke }}>
          ₹{data.value.toLocaleString()}
        </div>
      </div>
    );
  }
  return null;
};

const statIcons = {
  revenue: IconDollarSign,
  invoices: IconSend,
  pending: IconClock,
  customers: IconUsers,
  expenses: IconBriefcase,
  profit: IconPieChart,
  failed: IconAlertOctagon,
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

function getFormattedDate(d = new Date()) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const hours = d.getHours() % 12 || 12;
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  const ampm = d.getHours() >= 12 ? 'PM' : 'AM';

  return `${days[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')} ${monthNames[d.getMonth()]} ${d.getFullYear()} • ${hours}:${minutes}:${seconds} ${ampm}`;
}


/* ═══════════════════════════════════════
   Dashboard Component
   ═══════════════════════════════════════ */
export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // KPI Modal State
  const defaultKpiIds = ["rev", "inv", "pend", "cust"];
  const [visibleKpiIds, setVisibleKpiIds] = useState(defaultKpiIds);
  const [isKpiModalOpen, setIsKpiModalOpen] = useState(false);

  // Empty State Simulator
  const [simulateNewUser, setSimulateNewUser] = useState(false);

  // Chart State
  const [selectedChartMetric, setSelectedChartMetric] = useState("revenue");
  const [selectedChartYear, setSelectedChartYear] = useState("2026");
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);

  // Report State
  const [selectedReportType, setSelectedReportType] = useState("invoices");
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Billy AI Message State
  const [billyMessage, setBillyMessage] = useState("");

  // Notifications State
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const mockNotifications = [
    { id: 1, type: 'warning', title: 'Low Stock Alert', message: 'USB-C Hub is currently out of stock.', time: '10 mins ago' },
    { id: 2, type: 'warning', title: 'Low Stock Alert', message: 'Webcam 1080p stock dropped below threshold.', time: '1 hour ago' },
    { id: 3, type: 'info', title: 'System Update', message: 'Barcode printing is now available.', time: '2 hours ago' }
  ];

  useEffect(() => {
    const saved = localStorage.getItem("easybill_dashboard_kpis");
    if (saved) {
      try {
        setVisibleKpiIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved KPIs");
      }
    }

    const savedChart = localStorage.getItem("easybill_dashboard_chart");
    if (savedChart) {
      setSelectedChartMetric(savedChart);
    }

    const savedChartYear = localStorage.getItem("easybill_dashboard_year");
    if (savedChartYear) {
      setSelectedChartYear(savedChartYear);
    }

    const savedReport = localStorage.getItem("easybill_dashboard_report");
    if (savedReport) {
      setSelectedReportType(savedReport);
    }
  }, []);

  const handleChartMetricChange = (val) => {
    setSelectedChartMetric(val);
    localStorage.setItem("easybill_dashboard_chart", val);
  };

  const handleChartYearChange = (val) => {
    setSelectedChartYear(val);
    localStorage.setItem("easybill_dashboard_year", val);
  };

  const handleReportTypeChange = (val) => {
    setSelectedReportType(val);
    localStorage.setItem("easybill_dashboard_report", val);
  };

  const toggleKpi = (id) => {
    setVisibleKpiIds(prev => {
      const newIds = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem("easybill_dashboard_kpis", JSON.stringify(newIds));
      return newIds;
    });
  };

  const activeKpis = availableKpis.filter(kpi => visibleKpiIds.includes(kpi.id));
  const currentChartData = chartDataByYear[selectedChartYear] || chartDataByYear["2026"];

  return (
    <div className="dashboard-layout" onClick={() => setIsNotificationsOpen(false)}>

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
            <div className="topbar__title">{active}</div>
            <div className="topbar__date" style={{ fontVariantNumeric: "tabular-nums" }}>{getFormattedDate(currentTime)}</div>
          </div>
          <div className="topbar__right">
            <div className="topbar__search">
              <IconSearch className="topbar__search-icon" size={16} />
              <input
                className="topbar__search-input"
                placeholder="Search invoices, customers..."
              />
            </div>
            <button
              className={`topbar__btn-toggle ${simulateNewUser ? 'active' : ''}`}
              onClick={() => setSimulateNewUser(!simulateNewUser)}
            >
              {simulateNewUser ? 'Exit Empty State' : 'Simulate Empty State'}
            </button>
            <button className="topbar__btn-primary">
              <IconPlus size={16} />
              New Invoice
            </button>
            <div className="topbar__notification" style={{ position: 'relative' }} onClick={(e) => { e.stopPropagation(); setIsNotificationsOpen(!isNotificationsOpen); }}>
              <IconBell className="topbar__notification-icon" size={18} />
              <div className="topbar__notification-dot" />

              {isNotificationsOpen && (
                <div className="notifications-dropdown" onClick={e => e.stopPropagation()}>
                  <div className="notifications-dropdown__header">
                    <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--clr-text)' }}>Notifications</h4>
                    <span style={{ fontSize: '11px', color: 'var(--clr-primary)', cursor: 'pointer', fontWeight: 500 }} onClick={() => setIsNotificationsOpen(false)}>Mark all read</span>
                  </div>
                  <div className="notifications-dropdown__body">
                     {mockNotifications.map(n => (
                        <div key={n.id} className={`notification-item notification-item--${n.type}`}>
                           <div className="notification-item__icon">
                             {n.type === 'warning' ? <IconAlertCircle size={14} /> : <IconBell size={14} />}
                           </div>
                           <div className="notification-item__content">
                             <div className="notification-item__title">{n.title}</div>
                             <div className="notification-item__message">{n.message}</div>
                             <div className="notification-item__time">{n.time}</div>
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className="notifications-dropdown__footer" onClick={() => setIsNotificationsOpen(false)}>
                    View all notifications
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="content">
          {active === "Products" ? (
            <Inventory simulateNewUser={simulateNewUser} />
          ) : active === "New Invoice" ? (
            <Billing />
          ) : (
            <>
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

              {/* Stats Header */}
              <div className="stats-header">
                <h2 className="section-title">Overview</h2>
                <button className="btn-outline" onClick={() => setIsKpiModalOpen(true)}>
                  <IconSliders size={14} />
                  Customize KPIs
                </button>
              </div>

              {/* Stats */}
              <div className="stats-grid">
                {activeKpis.map((s, i) => {
                  const StatIcon = statIcons[s.iconType];
                  const displayValue = simulateNewUser ? (s.value.startsWith("₹") ? "₹0" : "0") : s.value;
                  const displayChange = simulateNewUser ? "0%" : s.change;
                  const displayUp = simulateNewUser ? true : s.up;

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
                      <div className="stat-card__value">{displayValue}</div>
                      <div className="stat-card__footer">
                        <span className={`stat-card__badge ${displayUp ? "stat-card__badge--up" : "stat-card__badge--down"}`}>
                          {displayUp ? <IconTrendingUp size={12} /> : <IconTrendingDown size={12} />}
                          {displayChange}
                        </span>
                        <span className="stat-card__sub">{s.sub}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chart + Quick Actions */}
              <div className="two-col-grid">

                {/* Area Chart */}
                <div className="chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="chart-card__header">
                    <div>
                      <div className="chart-card__title">Overview</div>
                      <div className="chart-card__subtitle">Monthly performance — {selectedChartYear}</div>
                    </div>
                    <button className="btn-outline" onClick={() => setIsChartModalOpen(true)}>
                      <IconSettings size={14} />
                      Customize Chart
                    </button>
                  </div>
                  <div className="chart-area-container" style={{ position: 'relative', width: '100%', flex: 1, minHeight: '240px', marginTop: '16px' }}>
                    <div style={{ position: 'absolute', inset: 0, opacity: simulateNewUser ? 0.15 : 1, transition: 'opacity 0.3s', pointerEvents: simulateNewUser ? 'none' : 'auto' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={simulateNewUser ? chartDataByYear["2025"] : currentChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            {chartMetrics.map(m => (
                              <linearGradient key={m.id} id={`color-${m.id}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={m.color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={m.color} stopOpacity={0} />
                              </linearGradient>
                            ))}
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--clr-border)" opacity={0.5} />
                          <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--clr-text-muted)', fontSize: 12 }}
                            dy={10}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--clr-text-muted)', fontSize: 12 }}
                            tickFormatter={(val) => `₹${val / 1000}k`}
                          />
                          <Tooltip content={<CustomTooltip selectedYear={selectedChartYear} />} cursor={{ stroke: 'var(--clr-border)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                          {chartMetrics.filter(m => m.id === (simulateNewUser ? "revenue" : selectedChartMetric)).map(m => (
                            <Area
                              key={m.id}
                              type="natural"
                              dataKey={m.id}
                              stroke={m.stroke}
                              strokeWidth={3}
                              fillOpacity={1}
                              fill={`url(#color-${m.id})`}
                              activeDot={{ r: 6, strokeWidth: 0, fill: m.stroke }}
                            />
                          ))}
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    {simulateNewUser && (
                      <div className="empty-state" style={{ position: 'absolute', inset: 0, zIndex: 10, background: 'transparent', border: 'none' }}>
                        <div className="empty-state__icon-wrapper">
                          <div className="empty-state__icon-glow" />
                          <div className="empty-state__icon"><IconBarChart size={32} /></div>
                        </div>
                        <div className="empty-state__title">No data to display</div>
                        <div className="empty-state__desc">Create your first invoice to unlock revenue trends and insights.</div>
                        <button className="empty-state__btn">Create Invoice</button>
                      </div>
                    )}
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

                {/* Recent Report Table */}
                <div className="invoices-card">
                  <div className="invoices-card__header">
                    <div>
                      <div className="invoices-card__title">
                        {selectedReportType === 'invoices' && 'Recent Invoices'}
                        {selectedReportType === 'customers' && 'Recent Customers'}
                        {selectedReportType === 'suppliers' && 'Recent Suppliers'}
                        {selectedReportType === 'products' && 'Recent Products'}
                      </div>
                      <div className="invoices-card__subtitle">Last 6 records</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-outline" onClick={() => setIsReportModalOpen(true)}>
                        <IconSettings size={14} />
                        Customize
                      </button>
                      <button className="invoices-card__view-all">View all</button>
                    </div>
                  </div>
                  <table className="invoices-table">
                    <thead>
                      <tr>
                        {selectedReportType === 'invoices' && (
                          <><th>Invoice</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th><th></th></>
                        )}
                        {selectedReportType === 'customers' && (
                          <><th>ID</th><th>Customer Name</th><th>Email</th><th>Total Billed</th><th>Status</th><th></th></>
                        )}
                        {selectedReportType === 'suppliers' && (
                          <><th>ID</th><th>Supplier Name</th><th>Category</th><th>Balance</th><th>Status</th><th></th></>
                        )}
                        {selectedReportType === 'products' && (
                          <><th>SKU</th><th>Product Name</th><th>Stock</th><th>Price</th><th>Status</th><th></th></>
                        )}
                      </tr>
                    </thead>
                    {simulateNewUser ? (
                      <tbody>
                        <tr>
                          <td colSpan="6">
                            <div className="empty-state empty-state--sm" style={{ padding: '40px 0' }}>
                              <div className="empty-state__icon-wrapper">
                                <div className="empty-state__icon"><IconFileText size={24} /></div>
                              </div>
                              <div className="empty-state__title">No data available</div>
                              <div className="empty-state__desc" style={{ marginBottom: '20px' }}>You haven't generated any data for this report yet.</div>
                              <button className="empty-state__btn">
                                {selectedReportType === 'invoices' && 'Create Invoice'}
                                {selectedReportType === 'customers' && 'Add Customer'}
                                {selectedReportType === 'suppliers' && 'Add Supplier'}
                                {selectedReportType === 'products' && 'Add Product'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    ) : (
                      <tbody>
                        {selectedReportType === 'invoices' && recentInvoices.map((inv, i) => (
                          <tr key={i}>
                            <td className="invoices-table__id">{inv.id}</td>
                            <td className="invoices-table__customer">{inv.customer}</td>
                            <td className="invoices-table__amount">{inv.amount}</td>
                            <td>
                              <span className={`status-badge status-badge--${inv.status.toLowerCase().replace(/ /g, '-')}`}>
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
                        {selectedReportType === 'customers' && recentCustomers.map((cus, i) => (
                          <tr key={i}>
                            <td className="invoices-table__id">{cus.id}</td>
                            <td className="invoices-table__customer">{cus.name}</td>
                            <td className="invoices-table__amount" style={{ fontWeight: 400 }}>{cus.email}</td>
                            <td className="invoices-table__amount">{cus.billed}</td>
                            <td>
                              <span className={`status-badge status-badge--${cus.status.toLowerCase().replace(/ /g, '-')}`}>
                                <span className="status-badge__dot" />
                                {cus.status}
                              </span>
                            </td>
                            <td>
                              <button className="invoices-table__view-btn">View</button>
                            </td>
                          </tr>
                        ))}
                        {selectedReportType === 'suppliers' && recentSuppliers.map((sup, i) => (
                          <tr key={i}>
                            <td className="invoices-table__id">{sup.id}</td>
                            <td className="invoices-table__customer">{sup.name}</td>
                            <td className="invoices-table__amount" style={{ fontWeight: 400 }}>{sup.category}</td>
                            <td className="invoices-table__amount">{sup.balance}</td>
                            <td>
                              <span className={`status-badge status-badge--${sup.status.toLowerCase().replace(/ /g, '-')}`}>
                                <span className="status-badge__dot" />
                                {sup.status}
                              </span>
                            </td>
                            <td>
                              <button className="invoices-table__view-btn">View</button>
                            </td>
                          </tr>
                        ))}
                        {selectedReportType === 'products' && recentProducts.map((prd, i) => (
                          <tr key={i}>
                            <td className="invoices-table__id">{prd.sku}</td>
                            <td className="invoices-table__customer">{prd.name}</td>
                            <td className="invoices-table__amount">{prd.stock} units</td>
                            <td className="invoices-table__amount">{prd.price}</td>
                            <td>
                              <span className={`status-badge status-badge--${prd.status.toLowerCase().replace(/ /g, '-')}`}>
                                <span className="status-badge__dot" />
                                {prd.status}
                              </span>
                            </td>
                            <td>
                              <button className="invoices-table__view-btn">View</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    )}
                  </table>
                </div>

                {/* Activity Timeline */}
                <div className="timeline-card" style={{ position: 'relative' }}>
                  <div className="timeline-card__header">
                    <div className="timeline-card__title">Activity</div>
                    <div className={`timeline-card__live ${simulateNewUser ? 'offline' : ''}`}>
                      <div className={`timeline-card__live-dot ${simulateNewUser ? 'offline' : ''}`} />
                      {simulateNewUser ? 'Offline' : 'Live'}
                    </div>
                  </div>
                  <div className="timeline-card__subtitle">Recent activity feed</div>
                  <div className="timeline-list">
                    {simulateNewUser ? (
                      <div className="empty-state empty-state--sm" style={{ marginTop: '24px' }}>
                        <div className="empty-state__icon-wrapper">
                          <div className="empty-state__icon"><IconClock size={24} /></div>
                        </div>
                        <div className="empty-state__title">No activity</div>
                        <div className="empty-state__desc">Your recent notifications will appear here.</div>
                      </div>
                    ) : (
                      timelineData.map((item, i) => (
                        <div key={i} className="timeline-item">
                          <div className={`timeline-item__dot timeline-item__dot--${item.dotType}`} />
                          <div className="timeline-item__text">{item.text}</div>
                          <div className="timeline-item__time">{item.time}</div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="timeline-fade-overlay" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* KPI Modal */}
        {isKpiModalOpen && (
          <div className="kpi-modal-overlay" onClick={() => setIsKpiModalOpen(false)}>
            <div className="kpi-modal" onClick={e => e.stopPropagation()}>
              <div className="kpi-modal__header">
                <div className="kpi-modal__title-group">
                  <h3>Customize Dashboard</h3>
                  <p>Select which metrics you want to see.</p>
                </div>
                <button className="kpi-modal__close" onClick={() => setIsKpiModalOpen(false)}>
                  <IconX size={20} />
                </button>
              </div>
              <div className="kpi-modal__list">
                {availableKpis.map(kpi => {
                  const isSelected = visibleKpiIds.includes(kpi.id);
                  const StatIcon = statIcons[kpi.iconType];
                  return (
                    <div key={kpi.id} className="kpi-toggle-item" onClick={() => toggleKpi(kpi.id)}>
                      <div className={`kpi-toggle-icon kpi-toggle-icon--${kpi.iconType}`}>
                        <StatIcon size={18} />
                      </div>
                      <div className="kpi-toggle-info">
                        <div className="kpi-toggle-label">{kpi.label}</div>
                        <div className="kpi-toggle-sub">{kpi.sub}</div>
                      </div>
                      <div className={`kpi-switch ${isSelected ? "kpi-switch--on" : "kpi-switch--off"}`}>
                        <div className="kpi-switch-handle" />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="kpi-modal__footer">
                <button className="btn-primary-solid" onClick={() => setIsKpiModalOpen(false)}>Done</button>
              </div>
            </div>
          </div>
        )}

        {/* Chart Settings Modal */}
        {isChartModalOpen && (
          <div className="kpi-modal-overlay" onClick={() => setIsChartModalOpen(false)}>
            <div className="kpi-modal" onClick={e => e.stopPropagation()}>
              <div className="kpi-modal__header">
                <div className="kpi-modal__title-group">
                  <h3>Customize Chart</h3>
                  <p>Select metric and reporting year.</p>
                </div>
                <button className="kpi-modal__close" onClick={() => setIsChartModalOpen(false)}>
                  <IconX size={20} />
                </button>
              </div>

              <div className="chart-modal__section">
                <div className="chart-modal__label">Select Metric</div>
                <div className="chart-modal__grid">
                  {chartMetrics.map(m => (
                    <div
                      key={m.id}
                      className={`chart-modal__option ${selectedChartMetric === m.id ? 'active' : ''}`}
                      onClick={() => handleChartMetricChange(m.id)}
                    >
                      {m.label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-modal__section">
                <div className="chart-modal__label">Select Year</div>
                <div className="chart-modal__grid">
                  {["2026", "2025", "2024"].map(year => (
                    <div
                      key={year}
                      className={`chart-modal__option ${selectedChartYear === year ? 'active' : ''}`}
                      onClick={() => handleChartYearChange(year)}
                    >
                      {year}
                    </div>
                  ))}
                </div>
              </div>

              <div className="kpi-modal__footer">
                <button className="btn-primary-solid" onClick={() => setIsChartModalOpen(false)}>Done</button>
              </div>
            </div>
          </div>
        )}

        {/* Report Settings Modal */}
        {isReportModalOpen && (
          <div className="kpi-modal-overlay" onClick={() => setIsReportModalOpen(false)}>
            <div className="kpi-modal" onClick={e => e.stopPropagation()}>
              <div className="kpi-modal__header">
                <div className="kpi-modal__title-group">
                  <h3>Customize Report Table</h3>
                  <p>Select which data set to display in the table.</p>
                </div>
                <button className="kpi-modal__close" onClick={() => setIsReportModalOpen(false)}>
                  <IconX size={20} />
                </button>
              </div>

              <div className="chart-modal__section">
                <div className="chart-modal__label">Select Report Type</div>
                <div className="chart-modal__grid">
                  {reportTypes.map(r => (
                    <div
                      key={r.id}
                      className={`chart-modal__option ${selectedReportType === r.id ? 'active' : ''}`}
                      onClick={() => handleReportTypeChange(r.id)}
                    >
                      {r.label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="kpi-modal__footer">
                <button className="btn-primary-solid" onClick={() => setIsReportModalOpen(false)}>Done</button>
              </div>
            </div>
          </div>
        )}

        {/* Billy AI Assistant FAB */}
        {billyMessage && (
          <div className="billy-speech-bubble">
            {billyMessage}
          </div>
        )}
        <div
          className="billy-ai-fab"
          onMouseEnter={() => setBillyMessage("Hi, I'm Billy! Need any assistance?")}
          onMouseLeave={() => setBillyMessage("")}
        >
          <IconBilly size={56} />
        </div>

      </main>
    </div>
  );
}