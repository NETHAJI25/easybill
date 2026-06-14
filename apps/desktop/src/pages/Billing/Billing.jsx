import React, { useState, useRef, useEffect } from 'react';

import './billing.css';

import ThermalInvoice from '../../components/invoices/ThermalInvoice';
import CorporateInvoice from '../../components/invoices/CorporateInvoice';
import GSTInvoice from '../../components/invoices/GSTInvoice';

import {
  IconPlus, IconTrash, IconSave, IconSend, IconChevronDown, IconBarcode, IconX, IconFileText, IconPrinter, IconAlertCircle
} from '../../components/ui/Icons';

const mockInventory = [
  { id: "PRD-201", name: "Wireless Mouse", price: 1200, stock: 14, tax: 18, hsnCode: "8471" },
  { id: "PRD-202", name: "Mechanical Keyboard", price: 4500, stock: 45, tax: 18, hsnCode: "8471" },
  { id: "PRD-203", name: "27-inch Monitor", price: 18000, stock: 8, tax: 28, hsnCode: "8528" },
  { id: "PRD-204", name: "USB-C Hub", price: 2100, stock: 0, tax: 18, hsnCode: "8544" },
  { id: "PRD-205", name: "Laptop Stand", price: 1500, stock: 120, tax: 18, hsnCode: "7616" },
  { id: "PRD-206", name: "Noise Cancelling Headphones", price: 8500, stock: 32, tax: 18, hsnCode: "8518" },
  { id: "PRD-207", name: "Webcam 1080p", price: 3200, stock: 3, tax: 18, hsnCode: "8525" },
  { id: "PRD-208", name: "Ergonomic Office Chair", price: 15500, stock: 12, tax: 18, hsnCode: "9403" },
  { id: "PRD-210", name: "1TB NVMe SSD", price: 6800, stock: 55, tax: 18, hsnCode: "8523" }
];

export default function Billing({ initialData }) {
  const [invoiceNo, setInvoiceNo] = useState("INV-1086");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [customer, setCustomer] = useState(initialData?.customer || "");
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [invoiceLayout, setInvoiceLayout] = useState('GST'); // 'Thermal', 'Corporate', 'GST'

  // New Invoice Fields
  const [invoiceStatus, setInvoiceStatus] = useState("Draft");
  const [invoiceType, setInvoiceType] = useState("Tax Invoice");
  const [placeOfSupply, setPlaceOfSupply] = useState("Tamil Nadu");
  const [employeeName, setEmployeeName] = useState("");

  // New Customer Fields
  const [countryCode, setCountryCode] = useState("+91");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerGstin, setCustomerGstin] = useState("");
  const [customerType, setCustomerType] = useState("B2B");

  // Transaction Type
  const [transactionType, setTransactionType] = useState(initialData?.transactionType || "Sale"); // "Sale" or "Purchase"

  const [pendingModeSwitch, setPendingModeSwitch] = useState(null);

  const handleModeChange = (newMode) => {
    if (transactionType === newMode) return;
    setPendingModeSwitch(newMode);
  };

  const confirmModeSwitch = () => {
    if (pendingModeSwitch) {
      setTransactionType(pendingModeSwitch);
      setInvoiceNo(pendingModeSwitch === 'Sale' ? "INV-1086" : "PINV-1001");
      setInvoiceStatus("Draft");
      setPendingModeSwitch(null);
    }
  };

  const [paymentMode, setPaymentMode] = useState("Cash");
  const [paymentStatus, setPaymentStatus] = useState("Unpaid");
  const [receivedAmount, setReceivedAmount] = useState("");

  const [items, setItems] = useState(initialData?.items || [
    { id: 1, productId: "", name: "", hsnCode: "", qty: 1, rate: 0, taxRate: 0, amount: 0, taxAmount: 0 }
  ]);

  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState("percent");

  const [activeDropdown, setActiveDropdown] = useState(null); // id of the item currently showing dropdown

  const [predefinedSaleNotes, setPredefinedSaleNotes] = useState([
    "Payment is due within 30 days from the invoice date.",
    "Thank you for choosing us for your business needs.",
    "All goods remain the property of the company until paid in full.",
    "Please contact us within 7 days for any invoice discrepancies."
  ]);
  const [predefinedPurchaseNotes, setPredefinedPurchaseNotes] = useState([
    "Goods received in good condition.",
    "All terms and conditions of supplier accepted.",
    "Payment to be released after quality check.",
    "Please process within 15 days."
  ]);

  const predefinedNotes = transactionType === 'Sale' ? predefinedSaleNotes : predefinedPurchaseNotes;
  const setPredefinedNotes = transactionType === 'Sale' ? setPredefinedSaleNotes : setPredefinedPurchaseNotes;
  const [notesText, setNotesText] = useState("");

  const handleNotePillClick = (note) => {
    setNotesText(prev => prev ? prev + "\n" + note : note);
  };

  const handleSaveAsPredefined = () => {
    if (notesText.trim() && !predefinedNotes.includes(notesText.trim())) {
      setPredefinedNotes([...predefinedNotes, notesText.trim()]);
    }
  };

  const [isScanning, setIsScanning] = useState(false);
  const scanBuffer = useRef("");
  const scanTimeout = useRef(null);

  useEffect(() => {
    if (initialData?.transactionType === 'Purchase' && !invoiceNo) {
      setInvoiceNo("PINV-1001");
    }
  }, [initialData]);

  useEffect(() => {
    if (!isScanning) return;

    const handleKeyDown = (e) => {
      // Ignore keydowns if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'Enter') {
        if (scanBuffer.current.trim()) {
          const code = scanBuffer.current.trim();
          const product = mockInventory.find(p => p.id.toLowerCase() === code.toLowerCase() && p.stock > 0);
          if (product) {
            setItems(prevItems => {
              const existingItem = prevItems.find(item => item.productId === product.id);
              if (existingItem) {
                return prevItems.map(item => {
                  if (item.productId === product.id) {
                    const newQty = (parseFloat(item.qty) || 0) + 1;
                    const newAmount = newQty * item.rate;
                    const newTaxAmount = (newAmount * (item.taxRate || 0)) / 100;
                    return { ...item, qty: newQty, amount: newAmount, taxAmount: newTaxAmount };
                  }
                  return item;
                });
              } else {
                const emptyItemIndex = prevItems.findIndex(item => !item.productId);
                if (emptyItemIndex !== -1) {
                  const newItems = [...prevItems];
                  const newQty = parseFloat(newItems[emptyItemIndex].qty) || 1;
                  const newAmount = newQty * product.price;
                  const newTaxAmount = (newAmount * (product.tax || 0)) / 100;
                  newItems[emptyItemIndex] = {
                    ...newItems[emptyItemIndex],
                    productId: product.id,
                    name: product.name,
                    hsnCode: product.hsnCode || "",
                    taxRate: product.tax || 0,
                    rate: product.price,
                    amount: newAmount,
                    taxAmount: newTaxAmount
                  };
                  return newItems;
                } else {
                  return [...prevItems, {
                    id: Date.now(),
                    productId: product.id,
                    name: product.name,
                    hsnCode: product.hsnCode || "",
                    qty: 1,
                    taxRate: product.tax || 0,
                    rate: product.price,
                    amount: product.price,
                    taxAmount: (product.price * (product.tax || 0)) / 100
                  }];
                }
              }
            });
          }
          scanBuffer.current = "";
        }
      } else if (e.key.length === 1) {
        scanBuffer.current += e.key;
        if (scanTimeout.current) clearTimeout(scanTimeout.current);
        scanTimeout.current = setTimeout(() => {
          scanBuffer.current = "";
        }, 150); // clear buffer if slow typing (scanners are fast)
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (scanTimeout.current) clearTimeout(scanTimeout.current);
    };
  }, [isScanning]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), productId: "", name: "", hsnCode: "", qty: 1, rate: 0, taxRate: 0, amount: 0, taxAmount: 0 }]);
  };

  const handleRemoveItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'qty' || field === 'rate' || field === 'taxRate') {
          updatedItem.amount = (parseFloat(updatedItem.qty) || 0) * (parseFloat(updatedItem.rate) || 0);
          updatedItem.taxAmount = (updatedItem.amount * (parseFloat(updatedItem.taxRate) || 0)) / 100;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const selectProduct = (id, product) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newAmount = (parseFloat(item.qty) || 0) * product.price;
        return {
          ...item,
          productId: product.id,
          name: product.name,
          hsnCode: product.hsnCode || "",
          rate: product.price,
          taxRate: product.tax || 0,
          amount: newAmount,
          taxAmount: (newAmount * (product.tax || 0)) / 100
        };
      }
      return item;
    }));
    setActiveDropdown(null);
  };

  const subtotal = items.reduce((acc, item) => acc + (item.amount || 0), 0);
  const discountAmount = transactionType === 'Sale' ? (discountType === 'percent' ? (subtotal * discount) / 100 : parseFloat(discount) || 0) : 0;
  const taxableAmount = subtotal - discountAmount;

  // In item-wise tax calculation, total tax is the sum of item taxes
  const totalItemTax = items.reduce((acc, item) => acc + (item.taxAmount || 0), 0);
  
  // Distribute global discount proportionally across item taxes if there's a global discount
  let taxAmount = totalItemTax;
  if (discountAmount > 0 && subtotal > 0) {
    taxAmount = totalItemTax - (totalItemTax * (discountAmount / subtotal));
  }
  
  const taxRate = "Item-wise";
  const taxLabel = "Tax";

  const grandTotal = taxableAmount + taxAmount;
  const receivedVal = parseFloat(receivedAmount) || 0;
  const balance = grandTotal - receivedVal;

  const invoiceData = {
    invoiceNo, date, dueDate, customer, customerPhone, customerEmail, customerAddress, customerGstin,
    employeeName, invoiceStatus, invoiceType, placeOfSupply, paymentMode, paymentStatus,
    items, subtotal, discountAmount, taxAmount, grandTotal, taxRate, taxLabel, balance, receivedVal,
    transactionType
  };

  const renderSelectedInvoice = () => {
    if (invoiceLayout === 'Thermal') return <ThermalInvoice data={invoiceData} />;
    if (invoiceLayout === 'Corporate') return <CorporateInvoice data={invoiceData} />;
    return <GSTInvoice data={invoiceData} />;
  };

  return (
    <div className="billing-container">
      <div className="billing-header">
        <div>
          <h2 className="section-title">Create New {transactionType === 'Sale' ? 'Sale Invoice' : 'Purchase Invoice'}</h2>
        </div>
        <div className="billing-actions" style={{ alignItems: 'center' }}>
          <div className="view-toggle-group" style={{ marginRight: '8px' }}>
            <button 
              className={`view-toggle-btn ${transactionType === 'Sale' ? 'active' : ''}`} 
              style={{ padding: '6px 16px', fontSize: '13px', fontWeight: 600 }}
              onClick={() => handleModeChange('Sale')}
            >
              Sale
            </button>
            <button 
              className={`view-toggle-btn ${transactionType === 'Purchase' ? 'active' : ''}`} 
              style={{ padding: '6px 16px', fontSize: '13px', fontWeight: 600 }}
              onClick={() => handleModeChange('Purchase')}
            >
              Purchase
            </button>
          </div>
          <button className="btn-outline" onClick={() => setShowPreviewModal(true)}>
            <IconFileText size={16} /> Preview
          </button>
          <button className="btn-primary-solid" onClick={() => window.print()}>
            <IconSend size={16} /> Generate Invoice
          </button>
        </div>
      </div>

      <div className="billing-card">
        {/* Top Section: Details */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'var(--space-xl)', padding: 'var(--space-xl)', borderBottom: '1px solid rgba(0,0,0,0.08)', background: 'var(--clr-surface-hover)' }}>
          {/* Invoice Details Card */}
          <div style={{ background: 'var(--clr-surface)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--clr-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '16px', color: 'var(--clr-primary)' }}>Invoice Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
              <div className="form-group">
                <label className="form-label">Invoice Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={invoiceNo} 
                  onChange={(e) => setInvoiceNo(e.target.value)} 
                  readOnly={true} 
                  title="Auto-incremented" 
                  style={{ backgroundColor: 'var(--clr-surface-hover)', cursor: 'not-allowed' }} 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Invoice Status</label>
                <div className="custom-dropdown-container" style={{ width: '100%' }}>
                  <div
                    className="custom-dropdown-trigger"
                    onClick={() => setActiveDropdown(activeDropdown === 'invoiceStatus' ? null : 'invoiceStatus')}
                  >
                    <span>{invoiceStatus}</span>
                    <IconChevronDown size={14} />
                  </div>
                  {activeDropdown === 'invoiceStatus' && (
                    <div className="custom-dropdown-menu" style={{ width: '100%' }}>
                      {['Draft', 'Sent', 'Overdue', 'Paid'].map(val => (
                        <div
                          key={val}
                          className={`custom-dropdown-item ${invoiceStatus === val ? 'selected' : ''}`}
                          onClick={() => { setInvoiceStatus(val); setActiveDropdown(null); }}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Invoice Date</label>
                <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input type="date" className="form-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
              {transactionType === 'Sale' && (
                <div className="form-group">
                  <label className="form-label">Invoice Type</label>
                  <div className="custom-dropdown-container" style={{ width: '100%' }}>
                    <div
                      className="custom-dropdown-trigger"
                      onClick={() => setActiveDropdown(activeDropdown === 'invoiceType' ? null : 'invoiceType')}
                    >
                      <span>{invoiceType}</span>
                      <IconChevronDown size={14} />
                    </div>
                    {activeDropdown === 'invoiceType' && (
                      <div className="custom-dropdown-menu" style={{ width: '100%' }}>
                        {['Tax Invoice', 'Proforma', 'Bill of Supply'].map(val => (
                          <div
                            key={val}
                            className={`custom-dropdown-item ${invoiceType === val ? 'selected' : ''}`}
                            onClick={() => { setInvoiceType(val); setActiveDropdown(null); }}
                          >
                            {val}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="form-group">
                <label className="form-label">{transactionType === 'Sale' ? 'Place of Supply' : 'Place of Delivery'}</label>
                <input type="text" className="form-input" placeholder="e.g. Tamil Nadu" value={placeOfSupply} onChange={(e) => setPlaceOfSupply(e.target.value)} />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Employee / Salesperson Name</label>
                <input type="text" className="form-input" placeholder="e.g. John Doe" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Customer / Supplier Details Card */}
          <div style={{ background: 'var(--clr-surface)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--clr-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--clr-primary)' }}>{transactionType === 'Sale' ? 'Customer Details' : 'Supplier Details'}</h3>
              {transactionType === 'Sale' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Type:</label>
                  <div className="custom-dropdown-container" style={{ width: '150px' }}>
                    <div
                      className="custom-dropdown-trigger"
                      onClick={() => setActiveDropdown(activeDropdown === 'customerType' ? null : 'customerType')}
                      style={{ padding: '6px 10px', fontSize: '12px' }}
                    >
                      <span>{customerType === 'B2B' ? 'B2B (Business)' : 'B2C (Consumer)'}</span>
                      <IconChevronDown size={12} />
                    </div>
                    {activeDropdown === 'customerType' && (
                      <div className="custom-dropdown-menu" style={{ width: '100%' }}>
                        {[{ val: 'B2B', label: 'B2B (Business)' }, { val: 'B2C', label: 'B2C (Consumer)' }].map(item => (
                          <div
                            key={item.val}
                            className={`custom-dropdown-item ${customerType === item.val ? 'selected' : ''}`}
                            onClick={() => { setCustomerType(item.val); setActiveDropdown(null); }}
                          >
                            {item.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">{transactionType === 'Sale' ? 'Customer Name' : 'Supplier Name'}</label>
                <input type="text" className="form-input" placeholder={transactionType === 'Sale' ? "e.g. Acme Corp" : "e.g. XYZ Suppliers"} value={customer} onChange={(e) => setCustomer(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    className="form-input"
                    style={{ width: '60px', padding: '6px', textAlign: 'center', background: 'var(--clr-surface-hover)' }}
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  />
                  <input type="tel" className="form-input" style={{ flex: 1 }} placeholder="9876543210" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="mail@example.com" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Billing Address</label>
                <textarea className="form-input" rows="2" placeholder="Full address" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} style={{ resize: 'vertical' }}></textarea>
              </div>
              {(customerType === 'B2B' || transactionType === 'Purchase') && (
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">GSTIN <span style={{ color: 'var(--clr-text-muted)', fontWeight: 'normal', fontSize: '11px' }}>(Optional)</span></label>
                  <input type="text" className="form-input" placeholder="22AAAAA0000A1Z5" value={customerGstin} onChange={(e) => setCustomerGstin(e.target.value)} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Middle Section: Items Table */}
        <div className="billing-items-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Line Items</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setIsScanning(!isScanning)}
                className={`scanner-toggle-btn ${isScanning ? 'scanning-active' : ''}`}
                title="When active, you can use a hardware barcode scanner anywhere on the screen"
              >
                <IconBarcode size={16} />
                {isScanning ? 'Scanner Active (Listening...)' : 'Start Continuous Scan'}
              </button>
            </div>
          </div>
          <table className="billing-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>Product/Description</th>
                <th style={{ width: '10%' }}>HSN</th>
                <th style={{ width: '10%' }}>Qty</th>
                <th style={{ width: '15%' }}>Rate (₹)</th>
                <th style={{ width: '15%' }}>Tax %</th>
                <th style={{ width: '15%' }}>Amount (₹)</th>
                <th style={{ width: '5%' }}></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="billing-product-select">
                      <div className="billing-product-input-wrapper" onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Search product..."
                          value={item.name}
                          onChange={(e) => {
                            updateItem(item.id, 'name', e.target.value);
                            setActiveDropdown(item.id);
                          }}
                        />
                        <IconChevronDown size={14} className="billing-product-icon" />
                      </div>
                      {activeDropdown === item.id && (() => {
                        const searchLower = (item.name || '').toLowerCase();
                        const filtered = mockInventory.filter(prod =>
                          prod.stock > 0 &&
                          (!searchLower ||
                            prod.name.toLowerCase().includes(searchLower) ||
                            prod.id.toLowerCase().includes(searchLower))
                        );

                        return (
                          <div className="billing-dropdown">
                            {filtered.length > 0 ? (
                              filtered.map(prod => (
                                <div key={prod.id} className="billing-dropdown-item" onClick={() => selectProduct(item.id, prod)}>
                                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span>{prod.name} <span className="text-muted" style={{ fontSize: '11px', marginLeft: '4px' }}>({prod.id})</span></span>
                                    <span style={{ fontSize: '11px', color: 'var(--clr-text-secondary)', marginTop: '2px' }}>Stock: {prod.stock} units</span>
                                  </div>
                                  <span className="text-muted">₹{prod.price}</span>
                                </div>
                              ))
                            ) : (
                              <div className="billing-dropdown-item" style={{ color: 'var(--clr-text-muted)', justifyContent: 'center', cursor: 'default' }}>
                                No products found
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </td>
                  <td>
                    <input type="text" className="form-input" placeholder="HSN" value={item.hsnCode} onChange={(e) => updateItem(item.id, 'hsnCode', e.target.value)} readOnly={!!item.productId} />
                  </td>
                  <td>
                    <input type="number" min="1" className="form-input" value={item.qty} onChange={(e) => updateItem(item.id, 'qty', e.target.value)} />
                  </td>
                  <td>
                    <input type="number" min="0" className="form-input" value={item.rate} onChange={(e) => updateItem(item.id, 'rate', e.target.value)} readOnly={!!item.productId} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <input 
                        type="number" 
                        min="0" 
                        className="form-input" 
                        style={{ padding: '6px', width: '60px' }} 
                        value={item.taxRate} 
                        onChange={(e) => updateItem(item.id, 'taxRate', parseFloat(e.target.value) || 0)} 
                        readOnly={!!item.productId}
                      />
                      <span className="text-muted" style={{ fontSize: '12px' }}>%</span>
                    </div>
                  </td>
                  <td>
                    <div className="billing-amount" style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>₹{item.amount.toFixed(2)}</span>
                      <span style={{ fontSize: '11px', color: 'var(--clr-text-muted)', fontWeight: 'normal' }}>+ ₹{(item.taxAmount || 0).toFixed(2)} Tax</span>
                    </div>
                  </td>
                  <td>
                    <button className="billing-delete-btn" onClick={() => handleRemoveItem(item.id)}>
                      <IconTrash size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="billing-add-btn" onClick={handleAddItem}>
            <IconPlus size={16} /> Add Line Item
          </button>
        </div>

        {/* Bottom Section: Totals */}
        <div className="billing-summary-section">
          <div className="billing-notes">
            <label className="form-label" style={{ display: 'block', marginBottom: '12px' }}>Notes / Terms</label>
            <div className="notes-pills">
              {predefinedNotes.map((note, idx) => (
                <div key={idx} className="note-pill">
                  <span onClick={() => handleNotePillClick(note)} style={{ cursor: 'pointer' }}>
                    + {note.length > 25 ? note.substring(0, 25) + '...' : note}
                  </span>
                  <button
                    className="note-pill-remove"
                    onClick={(e) => { e.stopPropagation(); setPredefinedNotes(prev => prev.filter((_, i) => i !== idx)); }}
                    title="Remove predefined note"
                  >
                    <IconX size={12} />
                  </button>
                </div>
              ))}
            </div>
            <textarea
              className="form-input"
              rows="4"
              placeholder="Select predefined terms or type your own..."
              style={{ width: '100%', marginTop: '12px' }}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
            ></textarea>
            <div style={{ marginTop: '8px', textAlign: 'right' }}>
              <button
                className="btn-outline"
                style={{ padding: '6px 12px', fontSize: '12px', display: 'inline-flex' }}
                onClick={handleSaveAsPredefined}
              >
                + Save as Predefined
              </button>
            </div>
          </div>
          <div className="billing-totals">
            <div className="billing-total-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {transactionType === 'Sale' && (
              <div className="billing-total-row">
                <span className="billing-tax-label">
                  Discount
                  <div className="view-toggle-group" style={{ margin: '0 8px' }}>
                    <button 
                      className={`view-toggle-btn ${discountType === 'percent' ? 'active' : ''}`}
                      onClick={() => setDiscountType('percent')}
                      style={{ padding: '2px 8px', fontSize: '12px', minWidth: '32px' }}
                    >
                      %
                    </button>
                    <button 
                      className={`view-toggle-btn ${discountType === 'flat' ? 'active' : ''}`}
                      onClick={() => setDiscountType('flat')}
                      style={{ padding: '2px 8px', fontSize: '12px', minWidth: '32px' }}
                    >
                      ₹
                    </button>
                  </div>
                  <input type="number" min="0" className="form-input billing-tax-input" value={discount} onChange={(e) => setDiscount(e.target.value)} />
                </span>
                <span>-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="billing-total-row">
              <span className="billing-tax-label">
                Total Tax
              </span>
              <span>+₹{taxAmount.toFixed(2)}</span>
            </div>
            <div className="billing-total-row billing-grand-total">
              <span className="billing-grand-total-label">Grand Total</span>
              <span className="billing-grand-total-value">₹{grandTotal.toFixed(2)}</span>
            </div>
            <div className="billing-total-row" style={{ marginTop: '16px' }}>
              <span style={{ color: 'var(--clr-text-secondary)' }}>Payment Status</span>
              <div className="custom-dropdown-container" style={{ width: '140px' }}>
                <div
                  className="custom-dropdown-trigger"
                  onClick={() => setActiveDropdown(activeDropdown === 'paymentStatus' ? null : 'paymentStatus')}
                  style={{ padding: '6px 10px' }}
                >
                  <span>{paymentStatus}</span>
                  <IconChevronDown size={14} />
                </div>
                {activeDropdown === 'paymentStatus' && (
                  <div className="custom-dropdown-menu" style={{ width: '100%' }}>
                    {['Unpaid', 'Partially Paid', 'Paid'].map(val => (
                      <div
                        key={val}
                        className={`custom-dropdown-item ${paymentStatus === val ? 'selected' : ''}`}
                        onClick={() => { setPaymentStatus(val); setActiveDropdown(null); }}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="billing-total-row">
              <span style={{ color: 'var(--clr-text-secondary)' }}>Payment Mode</span>
              <div className="custom-dropdown-container" style={{ width: '140px' }}>
                <div
                  className="custom-dropdown-trigger"
                  onClick={() => setActiveDropdown(activeDropdown === 'paymentMode' ? null : 'paymentMode')}
                  style={{ padding: '6px 10px' }}
                >
                  <span>{paymentMode}</span>
                  <IconChevronDown size={14} />
                </div>
                {activeDropdown === 'paymentMode' && (
                  <div className="custom-dropdown-menu" style={{ width: '100%' }}>
                    {['Cash', 'UPI', 'Card', 'Bank Transfer', 'Unpaid'].map(val => (
                      <div
                        key={val}
                        className={`custom-dropdown-item ${paymentMode === val ? 'selected' : ''}`}
                        onClick={() => { setPaymentMode(val); setActiveDropdown(null); }}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="billing-total-row">
              <span style={{ color: 'var(--clr-text-secondary)' }}>Received Amount</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="text-muted">₹</span>
                <input type="number" min="0" className="form-input billing-tax-input" style={{ width: '90px', paddingRight: '8px' }} placeholder={grandTotal.toFixed(0)} value={receivedAmount} onChange={(e) => setReceivedAmount(e.target.value)} />
              </span>
            </div>
            <div className="billing-total-row" style={{
              marginTop: '8px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(0,0,0,0.06)',
              color: balance > 0 ? 'var(--clr-danger, #ef4444)' : (balance < 0 ? 'var(--clr-warning, #f59e0b)' : 'var(--clr-success, #10b981)'),
              fontWeight: '700',
              fontSize: '16px'
            }}>
              <span>{balance < 0 ? 'Change Due' : 'Balance'}</span>
              <span>₹{Math.abs(balance).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Printable Invoice - Only visible during window.print() */}
      <div className="print-only-invoice">
        {renderSelectedInvoice()}
      </div>

      {showPreviewModal && (
        <div className="preview-modal-overlay">
          <div className="preview-modal-content">
            <div className="preview-modal-header no-print">
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>Invoice Preview</h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <select className="form-input" style={{ padding: '6px 12px', height: 'auto', backgroundColor: 'var(--clr-surface)' }} value={invoiceLayout} onChange={(e) => setInvoiceLayout(e.target.value)}>
                  <option value="Thermal">Thermal Receipt (Small)</option>
                  <option value="Corporate">Corporate {transactionType === 'Sale' ? 'Invoice' : 'Bill'} (A4)</option>
                  <option value="GST">GST Tax {transactionType === 'Sale' ? 'Invoice' : 'Bill'} (A4)</option>
                </select>
                <button className="btn-primary-solid" onClick={() => window.print()}>
                  <IconPrinter size={16} /> Print / Save as PDF
                </button>
                <button className="btn-outline" onClick={() => setShowPreviewModal(false)}>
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

      {/* Confirm Mode Switch Modal */}
      {pendingModeSwitch && (
        <div className="preview-modal-overlay" style={{ padding: '20px', zIndex: 10000, justifyContent: 'center' }} onClick={() => setPendingModeSwitch(null)}>
          <div className="preview-modal-content fadeInUp" style={{ minHeight: 'auto', maxWidth: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '32px', background: 'var(--clr-surface)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--clr-warning-bg)', color: 'var(--clr-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5), 0 4px 12px rgba(245, 158, 11, 0.15)' }}>
                <IconAlertCircle size={28} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--clr-text)', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
                Switch to {pendingModeSwitch}?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--clr-text-muted)', lineHeight: '1.6', marginBottom: '32px' }}>
                Are you sure you want to switch to <strong>{pendingModeSwitch}</strong> mode? The current invoice will automatically be saved as a Draft.
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn-outline" 
                  style={{ flex: 1, padding: '12px', fontSize: '14px' }}
                  onClick={() => setPendingModeSwitch(null)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary-solid" 
                  style={{ flex: 1, padding: '12px', fontSize: '14px', background: 'var(--clr-primary)', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)' }}
                  onClick={confirmModeSwitch}
                >
                  Yes, Switch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
