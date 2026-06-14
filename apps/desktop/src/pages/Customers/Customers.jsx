import React, { useState } from 'react';
import './customers-page.css';
import { IconSearch, IconPlus, IconUser, IconBriefcase, IconEdit, IconTrash, IconEye, IconUsers, IconCheckCircle, IconDollarSign, IconClock, IconAlertCircle } from '../../components/ui/Icons';

const mockCustomers = [
  { id: "CUS-101", name: "Acme Corp", email: "billing@acme.co", phone: "+91 98765 43210", billed: "₹1,25,000", status: "Active" },
  { id: "CUS-102", name: "Globex Inc", email: "finance@globex.com", phone: "+91 98765 43211", billed: "₹84,000", status: "Active" },
  { id: "CUS-103", name: "Soylent", email: "hello@soylent.com", phone: "+91 98765 43212", billed: "₹32,500", status: "Inactive" },
  { id: "CUS-104", name: "Initech", email: "accounts@initech.com", phone: "+91 98765 43213", billed: "₹1,05,000", status: "Active" },
  { id: "CUS-105", name: "Umbrella Corp", email: "info@umbrella.co", phone: "+91 98765 43214", billed: "₹45,000", status: "Pending" },
  { id: "CUS-106", name: "Stark Ind", email: "tony@stark.com", phone: "+91 98765 43215", billed: "₹2,50,000", status: "Active" }
];

const mockSuppliers = [
  { id: "SUP-01", name: "Tech Solutions", category: "Hardware", contact: "Alice Smith", balance: "₹12,500", status: "Paid" },
  { id: "SUP-02", name: "Office Depot", category: "Supplies", contact: "Bob Johnson", balance: "₹4,200", status: "Unpaid" },
  { id: "SUP-03", name: "Cloudways", category: "Software", contact: "Carol White", balance: "₹8,500", status: "Paid" },
  { id: "SUP-04", name: "WeWork", category: "Real Estate", contact: "David Brown", balance: "₹45,000", status: "Overdue" },
  { id: "SUP-05", name: "FedEx", category: "Logistics", contact: "Eve Davis", balance: "₹3,100", status: "Paid" },
  { id: "SUP-06", name: "AWS", category: "Hosting", contact: "Frank Wilson", balance: "₹22,000", status: "Unpaid" }
];

export default function Customers() {
  const [viewMode, setViewMode] = useState('customers'); // 'customers' or 'suppliers'
  const [searchQuery, setSearchQuery] = useState('');

  // Filter logic
  const filteredData = (viewMode === 'customers' ? mockCustomers : mockSuppliers).filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.email && item.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="customers-page-container fadeInUp">
      <div className="customers-header" style={{ marginBottom: 'var(--space-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="section-title">Contacts Directory</h2>
          <p className="text-muted" style={{ fontSize: '13px', marginTop: '4px' }}>
            Manage your customers and suppliers in one place.
          </p>
        </div>
      </div>

      <div className="invoice-stats-grid">
        {(() => {
          const parseCurrency = (str) => parseInt(str.replace(/[^0-9]/g, ''), 10) || 0;
          const totalCustomers = mockCustomers.length;
          const activeCustomers = mockCustomers.filter(c => c.status === 'Active').length;
          const totalBilled = mockCustomers.reduce((acc, c) => acc + parseCurrency(c.billed), 0);
        
          const totalSuppliers = mockSuppliers.length;
          const unpaidSuppliers = mockSuppliers.filter(s => s.status === 'Unpaid' || s.status === 'Overdue').length;
          const totalBalance = mockSuppliers.reduce((acc, s) => acc + parseCurrency(s.balance), 0);
        
          const kpis = viewMode === 'customers' ? [
            { label: "Total Customers", value: totalCustomers.toString(), icon: IconUsers, type: "customers", badge: "+3", badgeType: "up", sub: "new this week" },
            { label: "Active Clients", value: activeCustomers.toString(), icon: IconCheckCircle, type: "profit", badge: "+10%", badgeType: "up", sub: "vs last month" },
            { label: "Total Billed", value: `₹${(totalBilled/1000).toFixed(1)}k`, icon: IconDollarSign, type: "revenue", badge: "+15%", badgeType: "up", sub: "vs last month" },
            { label: "Pending Issues", value: mockCustomers.filter(c => c.status === 'Pending').length.toString(), icon: IconClock, type: "pending", badge: "-2", badgeType: "down", sub: "vs last month" }
          ] : [
            { label: "Total Suppliers", value: totalSuppliers.toString(), icon: IconBriefcase, type: "expenses", badge: "+1", badgeType: "up", sub: "new this week" },
            { label: "Unpaid Invoices", value: unpaidSuppliers.toString(), icon: IconAlertCircle, type: "pending", badge: "+2", badgeType: "up", sub: "needs attention" },
            { label: "Total Balance", value: `₹${(totalBalance/1000).toFixed(1)}k`, icon: IconDollarSign, type: "warning", badge: "-5%", badgeType: "down", sub: "vs last month" },
            { label: "Paid Suppliers", value: mockSuppliers.filter(c => c.status === 'Paid').length.toString(), icon: IconCheckCircle, type: "profit", badge: "100%", badgeType: "up", sub: "on time" }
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
            <div className="invoices-card__title">{viewMode === 'customers' ? 'Customer List' : 'Supplier List'}</div>
            <div className="invoices-card__subtitle">View and manage your {viewMode}</div>
          </div>

          <div className="inventory-toolbar__left" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div className="view-toggle-group" style={{ padding: '2px', display: 'flex', background: 'var(--clr-surface-hover)', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)' }}>
              <button 
                className={`view-toggle-btn ${viewMode === 'customers' ? 'active' : ''}`}
                style={{ 
                  padding: '6px 12px', fontSize: '13px', border: 'none', 
                  background: viewMode === 'customers' ? 'var(--clr-surface)' : 'transparent', 
                  borderRadius: 'var(--radius-sm)', cursor: 'pointer', 
                  color: viewMode === 'customers' ? 'var(--clr-primary)' : 'var(--clr-text-muted)', 
                  fontWeight: viewMode === 'customers' ? 600 : 400, 
                  boxShadow: viewMode === 'customers' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px'
                }}
                onClick={() => setViewMode('customers')}
              >
                <IconUser size={14} /> Customers
              </button>
              <button 
                className={`view-toggle-btn ${viewMode === 'suppliers' ? 'active' : ''}`}
                style={{ 
                  padding: '6px 12px', fontSize: '13px', border: 'none', 
                  background: viewMode === 'suppliers' ? 'var(--clr-surface)' : 'transparent', 
                  borderRadius: 'var(--radius-sm)', cursor: 'pointer', 
                  color: viewMode === 'suppliers' ? 'var(--clr-primary)' : 'var(--clr-text-muted)', 
                  fontWeight: viewMode === 'suppliers' ? 600 : 400, 
                  boxShadow: viewMode === 'suppliers' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px'
                }}
                onClick={() => setViewMode('suppliers')}
              >
                <IconBriefcase size={14} /> Suppliers
              </button>
            </div>

            <div className="inventory-search" style={{ minWidth: '220px', position: 'relative' }}>
              <IconSearch size={16} className="inventory-search__icon" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--clr-text-muted)' }} />
              <input 
                type="text" 
                placeholder={`Search ${viewMode}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '8px 12px 8px 36px', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)', fontSize: '13px', background: 'var(--clr-surface)', color: 'var(--clr-text)', outline: 'none' }}
              />
            </div>
            
            <button className="btn-primary-solid" style={{ display: 'flex', alignItems: 'center', gap: '6px', height: '36px' }}>
              <IconPlus size={16} /> 
              {viewMode === 'customers' ? 'Add Customer' : 'Add Supplier'}
            </button>
          </div>
        </div>

        <div className="inventory-table-container" style={{ width: '100%', overflowX: 'auto' }}>
          <table className="invoices-data-table">
          <thead>
            {viewMode === 'customers' ? (
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Contact Info</th>
                <th>Total Billed</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            ) : (
              <tr>
                <th>Supplier ID</th>
                <th>Name</th>
                <th>Category / Contact</th>
                <th>Balance</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            )}
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id}>
                  {viewMode === 'customers' ? (
                    <>
                      <td style={{ fontWeight: 600, color: 'var(--clr-primary)' }}>{item.id}</td>
                      <td style={{ fontWeight: 500 }}>{item.name}</td>
                      <td>
                        <div style={{ fontSize: '13px', color: 'var(--clr-text)' }}>{item.email}</div>
                        <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginTop: '2px' }}>{item.phone}</div>
                      </td>
                      <td style={{ fontWeight: 500 }}>{item.billed}</td>
                      <td>
                        <span className={`status-badge status-badge--${item.status.toLowerCase()}`}>
                          <span className="status-badge__dot" />
                          {item.status}
                        </span>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ fontWeight: 600, color: 'var(--clr-primary)' }}>{item.id}</td>
                      <td style={{ fontWeight: 500 }}>{item.name}</td>
                      <td>
                        <div style={{ fontSize: '13px', color: 'var(--clr-text)' }}>{item.category}</div>
                        <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginTop: '2px' }}>{item.contact}</div>
                      </td>
                      <td style={{ fontWeight: 500 }}>{item.balance}</td>
                      <td>
                        <span className={`status-badge status-badge--${item.status.toLowerCase()}`}>
                          <span className="status-badge__dot" />
                          {item.status}
                        </span>
                      </td>
                    </>
                  )}
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button className="btn-icon" title="View Profile">
                        <IconEye size={18} />
                      </button>
                      <button className="btn-icon" title="Edit">
                        <IconEdit size={18} />
                      </button>
                      <button className="btn-icon" title="Delete" style={{ color: 'var(--clr-danger)' }}>
                        <IconTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="customers-empty">
                  <IconUsers size={32} style={{ opacity: 0.3, marginBottom: '16px' }} />
                  <p>No {viewMode} found matching your criteria.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  );
}
