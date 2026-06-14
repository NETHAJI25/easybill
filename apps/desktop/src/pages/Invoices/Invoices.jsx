import React, { useState } from 'react';
import './invoices-page.css';
import useInvoiceStore from '../../stores/useInvoiceStore';
import { IconSearch, IconEye, IconPrinter, IconX, IconDownload, IconFileText, IconDollarSign, IconCheckCircle, IconClock } from '../../components/ui/Icons';
import ThermalInvoice from '../../components/invoices/ThermalInvoice';
import CorporateInvoice from '../../components/invoices/CorporateInvoice';
import GSTInvoice from '../../components/invoices/GSTInvoice';

const mockInvoicesDatabase = [
  {
    invoiceNo: "INV-1084",
    customer: "Ravi Stores",
    customerAddress: "123 Market Rd, Chennai",
    customerEmail: "contact@ravistores.com",
    date: "04 Jun 2026",
    dueDate: "04 Jul 2026",
    grandTotal: 12400,
    status: "Paid",
    items: [{ name: "Pro Laptop", qty: 1, rate: 11000, amount: 11000 }],
    subtotal: 11000, taxAmount: 1400, taxRate: 18,
    paymentMode: "Bank Transfer", paymentStatus: "Paid"
  },
  {
    invoiceNo: "INV-1083",
    customer: "Metro Mart",
    customerAddress: "45 Shopping Complex, Mumbai",
    date: "03 Jun 2026",
    dueDate: "18 Jun 2026",
    grandTotal: 8750,
    status: "Pending",
    items: [
      { name: "Wireless Mouse", qty: 5, rate: 1500, amount: 7500 },
      { name: "USB Hub", qty: 1, rate: 1250, amount: 1250 }
    ],
    subtotal: 8750, taxAmount: 0, taxRate: 0,
    paymentMode: "Unpaid", paymentStatus: "Unpaid"
  },
  {
    invoiceNo: "INV-1082",
    customer: "Sri Traders",
    date: "02 Jun 2026",
    dueDate: "02 Jun 2026",
    grandTotal: 5200,
    status: "Paid",
    items: [{ name: "Office Chair", qty: 1, rate: 5200, amount: 5200 }],
    subtotal: 5200, taxAmount: 0, taxRate: 0,
    paymentMode: "Cash", paymentStatus: "Paid"
  },
  {
    invoiceNo: "INV-1081",
    customer: "Lakshmi Textiles",
    customerGstin: "33AAAAA0000A1Z5",
    date: "01 Jun 2026",
    dueDate: "15 Jun 2026",
    grandTotal: 21000,
    status: "Overdue",
    items: [{ name: "Bulk Cotton Fabric", qty: 100, rate: 210, amount: 21000 }],
    subtotal: 21000, taxAmount: 0, taxRate: 0,
    paymentMode: "Unpaid", paymentStatus: "Unpaid"
  },
  {
    invoiceNo: "INV-1080",
    customer: "Vel Enterprises",
    date: "30 May 2026",
    dueDate: "30 May 2026",
    grandTotal: 9300,
    status: "Draft",
    items: [{ name: "Consulting Services", qty: 1, rate: 9300, amount: 9300 }],
    subtotal: 9300, taxAmount: 0, taxRate: 0,
    paymentMode: "Unpaid", paymentStatus: "Unpaid"
  }
];

export default function Invoices() {
  const storeInvoices = useInvoiceStore(s => s.invoices);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const invoiceSource = storeInvoices.length > 0 ? storeInvoices : mockInvoicesDatabase;

  // Modal state
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [invoiceLayout, setInvoiceLayout] = useState('GST');

  // Filter logic
  const filteredInvoices = invoiceSource.filter(inv => {
    const matchesTab = activeTab === 'All' || inv.status === activeTab;
    const matchesSearch = 
      inv.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) || 
      inv.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
  };

  const renderSelectedInvoice = () => {
    if (!selectedInvoice) return null;
    
    // Map existing structure to expected data
    const data = { ...selectedInvoice };
    
    if (invoiceLayout === 'Thermal') return <ThermalInvoice data={data} />;
    if (invoiceLayout === 'Corporate') return <CorporateInvoice data={data} />;
    return <GSTInvoice data={data} />;
  };

  return (
    <div className="invoices-page-container fadeInUp">
      <div className="invoices-header">
        <div>
          <h2 className="section-title">Invoices</h2>
          <p className="text-muted" style={{ fontSize: '13px', marginTop: '4px' }}>
            Manage and track all your generated invoices.
          </p>
        </div>
      </div>

      <div className="invoice-stats-grid">
        {(() => {
          const totalInvoices = invoiceSource.length;
          const totalAmount = invoiceSource.reduce((acc, inv) => acc + inv.grandTotal, 0);
          const paidAmount = invoiceSource.filter(inv => inv.status === 'Paid').reduce((acc, inv) => acc + inv.grandTotal, 0);
          const pendingAmount = invoiceSource.filter(inv => inv.status === 'Pending' || inv.status === 'Overdue').reduce((acc, inv) => acc + inv.grandTotal, 0);

          const kpis = [
            { label: "Total Invoices", value: totalInvoices.toString(), icon: IconFileText, type: "invoices", badge: "+5%", badgeType: "up", sub: "vs last month" },
            { label: "Total Amount", value: `₹${totalAmount.toLocaleString()}`, icon: IconDollarSign, type: "revenue", badge: "+12%", badgeType: "up", sub: "vs last month" },
            { label: "Paid Amount", value: `₹${paidAmount.toLocaleString()}`, icon: IconCheckCircle, type: "profit", badge: "+8%", badgeType: "up", sub: "vs last month" },
            { label: "Pending Amount", value: `₹${pendingAmount.toLocaleString()}`, icon: IconClock, type: "pending", badge: "-2%", badgeType: "down", sub: "vs last month" }
          ];

          return kpis.map((kpi, idx) => {
            const IconComponent = kpi.icon;
            return (
              <div key={idx} className="stat-card">
                <div className="stat-card__shimmer" />
                <div className={`stat-card__corner stat-card__corner--${kpi.type}`} />
                <div className="stat-card__header">
                  <div className={`stat-card__icon stat-card__icon--${kpi.type}`}>
                    <IconComponent size={20} />
                  </div>
                  <span className="stat-card__label">{kpi.label}</span>
                </div>
                <div className="stat-card__value">{kpi.value}</div>
                <div className="stat-card__footer">
                  <span className={`stat-card__badge stat-card__badge--${kpi.badgeType}`}>
                    {kpi.badge}
                  </span>
                  <span className="stat-card__sub">{kpi.sub}</span>
                </div>
              </div>
            );
          });
        })()}
      </div>

      <div className="invoices-card" style={{ minHeight: '550px' }}>
        <div className="invoices-card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ minWidth: 'max-content' }}>
            <div className="invoices-card__title">Invoice Directory</div>
            <div className="invoices-card__subtitle">Manage and track your generated invoices</div>
          </div>

          <div className="inventory-toolbar__left" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div className="view-toggle-group" style={{ padding: '2px', display: 'flex', background: 'var(--clr-surface-hover)', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)' }}>
              {['All', 'Paid', 'Pending', 'Overdue', 'Draft'].map(tab => (
                <button
                  key={tab}
                  className={`view-toggle-btn ${activeTab === tab ? 'active' : ''}`}
                  style={{ 
                    padding: '6px 12px', fontSize: '13px', border: 'none', 
                    background: activeTab === tab ? 'var(--clr-surface)' : 'transparent', 
                    borderRadius: 'var(--radius-sm)', cursor: 'pointer', 
                    color: activeTab === tab ? 'var(--clr-primary)' : 'var(--clr-text-muted)', 
                    fontWeight: activeTab === tab ? 600 : 400, 
                    boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="inventory-search" style={{ minWidth: '240px', position: 'relative' }}>
              <IconSearch size={16} className="inventory-search__icon" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--clr-text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search invoice or customer..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '8px 12px 8px 36px', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)', fontSize: '13px', background: 'var(--clr-surface)', color: 'var(--clr-text)', outline: 'none' }}
              />
            </div>
          </div>
        </div>

        <div className="inventory-table-container" style={{ width: '100%', overflowX: 'auto' }}>
          <table className="invoices-data-table">
          <thead>
            <tr>
              <th>Invoice No</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.length > 0 ? (
              filteredInvoices.map((inv) => (
                <tr key={inv.invoiceNo}>
                  <td style={{ fontWeight: 600, color: 'var(--clr-primary)' }}>{inv.invoiceNo}</td>
                  <td>{inv.date}</td>
                  <td>{inv.customer}</td>
                  <td style={{ fontWeight: 500 }}>₹{inv.grandTotal.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge status-badge--${inv.status.toLowerCase()}`}>
                      <span className="status-badge__dot" />
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button className="btn-icon" onClick={() => handleViewInvoice(inv)} title="Preview Invoice">
                        <IconEye size={18} />
                      </button>
                      <button className="btn-icon" title="Download PDF">
                        <IconDownload size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="invoices-empty">
                  <IconFileText size={32} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>No invoices found matching your criteria.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </div>

      {/* Hidden Printable Invoice - Only visible during window.print() */}
      <div className="print-only-invoice" style={{ display: 'none' }}>
        <style type="text/css" media="print">
          {`
            @media print {
              body * { visibility: hidden; }
              .print-only-invoice, .print-only-invoice * { visibility: visible; }
              .print-only-invoice { position: absolute; left: 0; top: 0; width: 100%; display: block !important; }
              .no-print { display: none !important; }
            }
          `}
        </style>
        {renderSelectedInvoice()}
      </div>

      {/* Preview Modal */}
      {selectedInvoice && (
        <div className="preview-modal-overlay">
          <div className="preview-modal-content">
            <div className="preview-modal-header no-print">
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>
                Preview: {selectedInvoice.invoiceNo}
              </h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <select 
                  className="form-input" 
                  style={{ padding: '6px 12px', height: 'auto', backgroundColor: 'var(--clr-surface)' }} 
                  value={invoiceLayout} 
                  onChange={(e) => setInvoiceLayout(e.target.value)}
                >
                  <option value="Thermal">Thermal Receipt (Small)</option>
                  <option value="Corporate">Corporate Invoice (A4)</option>
                  <option value="GST">GST Tax Invoice (A4)</option>
                </select>
                <button className="btn-primary-solid" onClick={() => window.print()}>
                  <IconPrinter size={16} /> Print / Save PDF
                </button>
                <button className="btn-outline" onClick={() => setSelectedInvoice(null)}>
                  <IconX size={16} /> Close
                </button>
              </div>
            </div>
            <div style={{ padding: '40px', background: 'var(--clr-surface-hover)', display: 'flex', justifyContent: 'center', minHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
              <div style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                {renderSelectedInvoice()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
