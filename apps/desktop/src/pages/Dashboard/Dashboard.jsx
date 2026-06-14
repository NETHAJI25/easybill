import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Inventory from '../Inventory/Inventory';
import Billing from '../Billing/Billing';
import Invoices from '../Invoices/Invoices';
import Customers from '../Customers/Customers';
import useInvoiceStore from '../../stores/useInvoiceStore';
import useInventoryStore from '../../stores/useInventoryStore';
import useCustomerStore from '../../stores/useCustomerStore';
import '../../styles/global.css';
import '../../components/layout/layout.css';
import './dashboard.css';
import { IconHome, IconFileText, IconPlusCircle, IconUsers, IconPackage, IconCreditCard, IconBarChart, IconSearch, IconBell, IconPlus, IconTrendingUp, IconTrendingDown, IconDollarSign, IconArrowRight, IconClock, IconSettings, IconSend, IconCheckCircle, IconAlertCircle, IconBilly, IconUser, IconSliders, IconX, IconBriefcase, IconPieChart, IconAlertOctagon } from '../../components/ui/Icons';

const defaultKpis = [
  { id: "rev", label: "Total Revenue", value: "₹2,45,800", change: "+12.5%", up: true, sub: "this month", iconType: "revenue" },
  { id: "inv", label: "Invoices Sent", value: "184", change: "+8.2%", up: true, sub: "this month", iconType: "invoices" },
  { id: "pend", label: "Pending Amount", value: "₹38,200", change: "-4.1%", up: false, sub: "overdue", iconType: "pending" },
  { id: "cust", label: "Customers", value: "312", change: "+3.8%", up: true, sub: "total active", iconType: "customers" },
  { id: "exp", label: "Total Expenses", value: "₹1,12,400", change: "+2.4%", up: false, sub: "this month", iconType: "expenses" },
  { id: "prof", label: "Net Profit", value: "₹1,33,400", change: "+15.2%", up: true, sub: "this month", iconType: "profit" },
  { id: "fail", label: "Failed Payments", value: "3", change: "-1", up: true, sub: "last 7 days", iconType: "failed" },
];

const defaultRecentInvoices = [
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

const defaultRecentCustomers = [
  { id: "CUS-101", name: "Acme Corp", email: "billing@acme.co", billed: "₹1,25,000", status: "Active" },
  { id: "CUS-102", name: "Globex Inc", email: "finance@globex.com", billed: "₹84,000", status: "Active" },
  { id: "CUS-103", name: "Soylent", email: "hello@soylent.com", billed: "₹32,500", status: "Inactive" },
  { id: "CUS-104", name: "Initech", email: "accounts@initech.com", billed: "₹1,05,000", status: "Active" },
  { id: "CUS-105", name: "Umbrella Corp", email: "info@umbrella.co", billed: "₹45,000", status: "Pending" },
  { id: "CUS-106", name: "Stark Ind", email: "tony@stark.com", billed: "₹2,50,000", status: "Active" }
];

const defaultRecentSuppliers = [
  { id: "SUP-01", name: "Tech Solutions", category: "Hardware", balance: "₹12,500", status: "Paid" },
  { id: "SUP-02", name: "Office Depot", category: "Supplies", balance: "₹4,200", status: "Unpaid" },
  { id: "SUP-03", name: "Cloudways", category: "Software", balance: "₹8,500", status: "Paid" },
  { id: "SUP-04", name: "WeWork", category: "Real Estate", balance: "₹45,000", status: "Overdue" },
  { id: "SUP-05", name: "FedEx", category: "Logistics", balance: "₹3,100", status: "Paid" },
  { id: "SUP-06", name: "AWS", category: "Hosting", balance: "₹22,000", status: "Unpaid" }
];

const defaultRecentProducts = [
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

const CustomTooltip = ({ active, payload, label, selectedYear, isCompareMode, chartTimeframe }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="chart-tooltip__label">{label} {chartTimeframe === "Monthly" && !isCompareMode ? selectedYear : ""}</div>
        {payload.map((data, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: data.stroke }} />
            <span style={{ color: 'var(--clr-text-muted)', fontSize: '12px' }}>{data.name}:</span>
            <span style={{ color: data.stroke, fontWeight: 600, fontSize: '13px' }}>
              ₹{(data.value || 0).toLocaleString()}
            </span>
          </div>
        ))}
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
  const [active, _setActive] = useState(() => {
    const hash = window.location.hash.replace('#', '').replace(/^\//, '');
    const pageMap = { '': 'Dashboard', billing: 'New Invoice', invoices: 'Invoices', customers: 'Customers', products: 'Products', settings: 'Settings', payments: 'Payments', reports: 'Reports' };
    return pageMap[hash] || 'Dashboard';
  });

  const setActive = (page) => {
    _setActive(page);
    const hashMap = { Dashboard: '', 'New Invoice': 'billing', Invoices: 'invoices', Customers: 'customers', Products: 'products', Settings: 'settings', Payments: 'payments', Reports: 'reports' };
    window.location.hash = hashMap[page] || '';
  };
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
  const [selectedChartMetric, setSelectedChartMetric] = useState(["revenue"]);
  const [selectedChartYear, setSelectedChartYear] = useState("2026");
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [compareYear, setCompareYear] = useState("2025");
  const [chartTimeframe, setChartTimeframe] = useState("Monthly");

  // Report State
  const [selectedReportType, setSelectedReportType] = useState("invoices");
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Billy AI Message State
  const [billyMessage, setBillyMessage] = useState("");

  // Notifications State
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Billing Initial Data State
  const [billingInitialData, setBillingInitialData] = useState(null);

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
      try {
        const parsed = JSON.parse(savedChart);
        if (Array.isArray(parsed)) setSelectedChartMetric(parsed);
        else setSelectedChartMetric([savedChart]);
      } catch (e) {
        setSelectedChartMetric([savedChart]);
      }
    }

    const savedChartYear = localStorage.getItem("easybill_dashboard_year");
    if (savedChartYear) {
      setSelectedChartYear(savedChartYear);
    }

    const savedTimeframe = localStorage.getItem("easybill_dashboard_timeframe");
    if (savedTimeframe) {
      setChartTimeframe(savedTimeframe);
    }

    const savedReport = localStorage.getItem("easybill_dashboard_report");
    if (savedReport) {
      setSelectedReportType(savedReport);
    }
  }, []);

  const handleChartMetricToggle = (val) => {
    setSelectedChartMetric(prev => {
      let newMetrics;
      if (isCompareMode) {
        newMetrics = [val];
      } else {
        if (prev.includes(val)) {
          newMetrics = prev.length > 1 ? prev.filter(m => m !== val) : prev;
        } else {
          newMetrics = [...prev, val];
        }
      }
      localStorage.setItem("easybill_dashboard_chart", JSON.stringify(newMetrics));
      return newMetrics;
    });
  };

  const handleChartYearChange = (val) => {
    setSelectedChartYear(val);
    localStorage.setItem("easybill_dashboard_year", val);
  };

  const handleTimeframeChange = (val) => {
    setChartTimeframe(val);
    localStorage.setItem("easybill_dashboard_timeframe", val);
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

  const invoices = useInvoiceStore(s => s.invoices);
  const inventoryItems = useInventoryStore(s => s.items);
  const customers = useCustomerStore(s => s.customers);
  const suppliers = useCustomerStore(s => s.suppliers);

  // Compute real KPIs from store data
  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((acc, i) => acc + (i.grandTotal || 0), 0);
  const pendingAmount = invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').reduce((acc, i) => acc + (i.grandTotal || 0), 0);
  const activeCustomers = customers.filter(c => c.status === 'Active').length;
  const hasRealData = invoices.length > 0 || inventoryItems.length > 0 || customers.length > 0;

  const recentInvoices = invoices.length > 0
    ? invoices.slice(0, 6).map(inv => ({
        id: inv.invoiceNo || inv.id,
        customer: inv.customer || inv.customerName || '',
        amount: `₹${(inv.grandTotal || 0).toLocaleString('en-IN')}`,
        status: inv.status || 'Draft',
        date: inv.date || (inv.createdAt ? inv.createdAt.split('T')[0] : '')
      }))
    : defaultRecentInvoices;

  const recentCustomers = customers.length > 0
    ? customers.slice(0, 6).map(c => ({
        id: c.id, name: c.name, email: c.email || '',
        billed: c.billed || `₹${(c.totalBilled || 0).toLocaleString('en-IN')}`,
        status: c.status || 'Active'
      }))
    : defaultRecentCustomers;

  const recentSuppliers = suppliers.length > 0
    ? suppliers.slice(0, 6).map(s => ({
        id: s.id, name: s.name, category: s.category || '',
        balance: s.balance || `₹${(s.totalBalance || 0).toLocaleString('en-IN')}`,
        status: s.status || 'Paid'
      }))
    : defaultRecentSuppliers;

  const recentProducts = inventoryItems.length > 0
    ? inventoryItems.slice(0, 6).map(p => ({
        sku: p.id || p.sku, name: p.name, stock: p.stock || 0,
        price: `₹${(p.price || 0).toLocaleString('en-IN')}`,
        status: p.status || 'In Stock'
      }))
    : defaultRecentProducts;

  const availableKpis = hasRealData ? [
    { id: "rev", label: "Total Revenue", value: `₹${totalRevenue.toLocaleString('en-IN')}`, change: "+12.5%", up: true, sub: "this month", iconType: "revenue" },
    { id: "inv", label: "Invoices Sent", value: invoices.length.toString(), change: "+8.2%", up: true, sub: "this month", iconType: "invoices" },
    { id: "pend", label: "Pending Amount", value: `₹${pendingAmount.toLocaleString('en-IN')}`, change: "-4.1%", up: false, sub: "overdue", iconType: "pending" },
    { id: "cust", label: "Customers", value: activeCustomers.toString(), change: "+3.8%", up: true, sub: "total active", iconType: "customers" },
    { id: "exp", label: "Total Expenses", value: `₹0`, change: "+2.4%", up: false, sub: "this month", iconType: "expenses" },
    { id: "prof", label: "Net Profit", value: `₹${totalRevenue.toLocaleString('en-IN')}`, change: "+15.2%", up: true, sub: "this month", iconType: "profit" },
    { id: "fail", label: "Failed Payments", value: invoices.filter(i => i.status === 'Overdue').length.toString(), change: "-1", up: true, sub: "last 7 days", iconType: "failed" },
  ] : defaultKpis;
  const activeKpis = availableKpis.filter(kpi => visibleKpiIds.includes(kpi.id));

  const handleCreatePurchaseBill = (selectedProducts) => {
    setBillingInitialData({
      transactionType: 'Purchase',
      customer: selectedProducts[0]?.supplierName || '',
      items: selectedProducts.map(p => ({
        id: Date.now() + Math.random(),
        productId: p.id,
        name: p.name,
        qty: 1, // Default to 1, user can change in billing
        rate: p.costPrice || p.price,
        amount: p.costPrice || p.price
      }))
    });
    setActive("New Invoice");
  };

  let currentChartData = [];
  if (chartTimeframe === "Yearly") {
    currentChartData = Object.keys(chartDataByYear).sort().map(year => {
      const months = chartDataByYear[year];
      const totalRev = months.reduce((acc, curr) => acc + (curr.revenue || 0), 0);
      const totalExp = months.reduce((acc, curr) => acc + (curr.expenses || 0), 0);
      const totalProf = months.reduce((acc, curr) => acc + (curr.profit || 0), 0);
      return {
        month: year,
        revenue: totalRev,
        expenses: totalExp,
        profit: totalProf
      };
    });
  } else {
    const baseData = chartDataByYear[selectedChartYear] || chartDataByYear["2026"];
    currentChartData = baseData;

    if (isCompareMode) {
      const compData = chartDataByYear[compareYear] || chartDataByYear["2025"];
      const metric = selectedChartMetric[0] || "revenue";
      currentChartData = baseData.map((d, i) => {
        const compD = compData[i] || {};
        return {
          month: d.month,
          [`${metric}_primary`]: d[metric],
          [`${metric}_compare`]: compD[metric]
        };
      });
    }
  }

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
            <button className="topbar__btn-primary" onClick={() => setActive("New Invoice")}>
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
            <Inventory simulateNewUser={simulateNewUser} onCreatePurchaseBill={handleCreatePurchaseBill} />
          ) : active === "New Invoice" ? (
            <Billing initialData={billingInitialData} />
          ) : active === "Invoices" ? (
            <Invoices />
          ) : active === "Customers" ? (
            <Customers />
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
                      <div className="chart-card__subtitle">{chartTimeframe === "Yearly" ? "Yearly aggregate performance" : `Monthly performance — ${selectedChartYear}`}</div>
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
                            {isCompareMode && chartMetrics.map(m => (
                              <linearGradient key={`${m.id}-compare`} id={`color-${m.id}-compare`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#94A3B8" stopOpacity={0} />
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
                          <Tooltip content={<CustomTooltip selectedYear={selectedChartYear} isCompareMode={isCompareMode} chartTimeframe={chartTimeframe} />} cursor={{ stroke: 'var(--clr-border)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                          
                          {(!isCompareMode || chartTimeframe === "Yearly") && chartMetrics.filter(m => simulateNewUser ? m.id === "revenue" : selectedChartMetric.includes(m.id)).map(m => (
                            <Area
                              key={m.id}
                              name={m.label}
                              type="natural"
                              dataKey={m.id}
                              stroke={m.stroke}
                              strokeWidth={3}
                              fillOpacity={1}
                              fill={`url(#color-${m.id})`}
                              activeDot={{ r: 6, strokeWidth: 0, fill: m.stroke }}
                            />
                          ))}

                          {isCompareMode && chartTimeframe === "Monthly" && (() => {
                            const m = chartMetrics.find(x => x.id === (selectedChartMetric[0] || "revenue")) || chartMetrics[0];
                            return (
                              <>
                                <Area
                                  key={`${m.id}-compare`}
                                  name={`${m.label} (${compareYear})`}
                                  type="natural"
                                  dataKey={`${m.id}_compare`}
                                  stroke="#94A3B8"
                                  strokeWidth={3}
                                  strokeDasharray="5 5"
                                  fillOpacity={1}
                                  fill={`url(#color-${m.id}-compare)`}
                                  activeDot={{ r: 6, strokeWidth: 0, fill: "#94A3B8" }}
                                />
                                <Area
                                  key={`${m.id}-primary`}
                                  name={`${m.label} (${selectedChartYear})`}
                                  type="natural"
                                  dataKey={`${m.id}_primary`}
                                  stroke={m.stroke}
                                  strokeWidth={3}
                                  fillOpacity={1}
                                  fill={`url(#color-${m.id})`}
                                  activeDot={{ r: 6, strokeWidth: 0, fill: m.stroke }}
                                />
                              </>
                            );
                          })()}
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
                        <button className="empty-state__btn" onClick={() => setActive("New Invoice")}>Create Invoice</button>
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
                      <div key={i} className="quick-action-item" onClick={() => {
                        if (a.label === 'Create Invoice') setActive('New Invoice');
                        if (a.label === 'Add Customer') setActive('Customers');
                        if (a.label === 'Add Product') setActive('Products');
                        if (a.label === 'View Reports') setActive('Reports');
                      }}>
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
                                {selectedReportType === 'invoices' && <span onClick={() => setActive("New Invoice")}>Create Invoice</span>}
                                {selectedReportType === 'customers' && <span onClick={() => setActive("Customers")}>Add Customer</span>}
                                {selectedReportType === 'suppliers' && <span onClick={() => setActive("Customers")}>Add Supplier</span>}
                                {selectedReportType === 'products' && <span onClick={() => setActive("Products")}>Add Product</span>}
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
                <div className="chart-modal__label">Select Timeframe</div>
                <div className="chart-modal__grid">
                  {["Monthly", "Yearly"].map(tf => (
                    <div
                      key={tf}
                      className={`chart-modal__option ${chartTimeframe === tf ? 'active' : ''}`}
                      onClick={() => handleTimeframeChange(tf)}
                    >
                      {tf}
                    </div>
                  ))}
                </div>
              </div>

              {chartTimeframe === "Monthly" && (
                <div className="chart-modal__section">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div className="chart-modal__label" style={{ margin: 0 }}>Compare Years</div>
                    <div className={`kpi-switch ${isCompareMode ? "kpi-switch--on" : "kpi-switch--off"}`} onClick={() => {
                      setIsCompareMode(!isCompareMode);
                      if (!isCompareMode) {
                        setSelectedChartMetric([selectedChartMetric[0] || "revenue"]);
                      }
                    }}>
                      <div className="kpi-switch-handle" />
                    </div>
                  </div>
                </div>
              )}

              <div className="chart-modal__section">
                <div className="chart-modal__label">Select Metric {(isCompareMode && chartTimeframe === "Monthly") ? "" : "(Multi-select)"}</div>
                <div className="chart-modal__grid">
                  {chartMetrics.map(m => {
                    const isActive = selectedChartMetric.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        className={`chart-modal__option ${isActive ? 'active' : ''}`}
                        onClick={() => handleChartMetricToggle(m.id)}
                      >
                        {m.label} {isActive && !(isCompareMode && chartTimeframe === "Monthly") && <IconCheckCircle size={14} style={{ marginLeft: '4px' }} />}
                      </div>
                    )
                  })}
                </div>
              </div>

              {chartTimeframe === "Monthly" && (
                <>
                  <div className="chart-modal__section">
                    <div className="chart-modal__label">{isCompareMode ? "Primary Year" : "Select Year"}</div>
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

                  {isCompareMode && (
                    <div className="chart-modal__section">
                      <div className="chart-modal__label">Compare With Year</div>
                      <div className="chart-modal__grid">
                        {["2026", "2025", "2024"].filter(y => y !== selectedChartYear).map(year => (
                          <div
                            key={year}
                            className={`chart-modal__option ${compareYear === year ? 'active' : ''}`}
                            onClick={() => setCompareYear(year)}
                          >
                            {year}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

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