import React, { useState, useRef, useEffect } from 'react';
import './dashboard.css';
import './billing.css';

// SVG Icons
const Icon = ({ children, size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    {children}
  </svg>
);
const IconPlus = (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Icon>;
const IconTrash = (p) => <Icon {...p}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></Icon>;
const IconSave = (p) => <Icon {...p}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></Icon>;
const IconSend = (p) => <Icon {...p}><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></Icon>;
const IconChevronDown = (p) => <Icon {...p}><polyline points="6 9 12 15 18 9"></polyline></Icon>;
const IconBarcode = (p) => <Icon {...p}><path d="M3 5v14"></path><path d="M8 5v14"></path><path d="M12 5v14"></path><path d="M17 5v14"></path><path d="M21 5v14"></path></Icon>;
const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></Icon>;

const mockInventory = [
  { id: "PRD-201", name: "Wireless Mouse", price: 1200 },
  { id: "PRD-202", name: "Mechanical Keyboard", price: 4500 },
  { id: "PRD-203", name: "27-inch Monitor", price: 18000 },
  { id: "PRD-204", name: "USB-C Hub", price: 2100 },
  { id: "PRD-205", name: "Laptop Stand", price: 1500 },
  { id: "PRD-206", name: "Noise Cancelling Headphones", price: 8500 },
  { id: "PRD-207", name: "Webcam 1080p", price: 3200 },
  { id: "PRD-208", name: "Ergonomic Office Chair", price: 15500 },
  { id: "PRD-210", name: "1TB NVMe SSD", price: 6800 }
];

export default function Billing() {
  const [invoiceNo, setInvoiceNo] = useState("INV-1086");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState("");
  const [customer, setCustomer] = useState("");

  const [items, setItems] = useState([
    { id: 1, productId: "", name: "", qty: 1, rate: 0, amount: 0 }
  ]);

  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState("percent");
  const [cgst, setCgst] = useState(9);
  const [sgst, setSgst] = useState(9);

  const [activeDropdown, setActiveDropdown] = useState(null); // id of the item currently showing dropdown

  const [predefinedNotes, setPredefinedNotes] = useState([
    "Payment is due within 30 days from the invoice date.",
    "Thank you for choosing us for your business needs.",
    "All goods remain the property of the company until paid in full.",
    "Please contact us within 7 days for any invoice discrepancies."
  ]);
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
    if (!isScanning) return;

    const handleKeyDown = (e) => {
      // Ignore keydowns if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'Enter') {
        if (scanBuffer.current.trim()) {
          const code = scanBuffer.current.trim();
          const product = mockInventory.find(p => p.id.toLowerCase() === code.toLowerCase());
          if (product) {
            setItems(prevItems => {
              const existingItem = prevItems.find(item => item.productId === product.id);
              if (existingItem) {
                return prevItems.map(item => {
                  if (item.productId === product.id) {
                    const newQty = (parseFloat(item.qty) || 0) + 1;
                    return { ...item, qty: newQty, amount: newQty * item.rate };
                  }
                  return item;
                });
              } else {
                const emptyItemIndex = prevItems.findIndex(item => !item.productId);
                if (emptyItemIndex !== -1) {
                  const newItems = [...prevItems];
                  newItems[emptyItemIndex] = {
                    ...newItems[emptyItemIndex],
                    productId: product.id,
                    name: product.name,
                    rate: product.price,
                    amount: (parseFloat(newItems[emptyItemIndex].qty) || 1) * product.price
                  };
                  return newItems;
                } else {
                  return [...prevItems, {
                    id: Date.now(),
                    productId: product.id,
                    name: product.name,
                    qty: 1,
                    rate: product.price,
                    amount: product.price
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
    setItems([...items, { id: Date.now(), productId: "", name: "", qty: 1, rate: 0, amount: 0 }]);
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
        if (field === 'qty' || field === 'rate') {
          updatedItem.amount = (parseFloat(updatedItem.qty) || 0) * (parseFloat(updatedItem.rate) || 0);
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const selectProduct = (id, product) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return {
          ...item,
          productId: product.id,
          name: product.name,
          rate: product.price,
          amount: (parseFloat(item.qty) || 0) * product.price
        };
      }
      return item;
    }));
    setActiveDropdown(null);
  };

  const subtotal = items.reduce((acc, item) => acc + (item.amount || 0), 0);
  const discountAmount = discountType === 'percent' ? (subtotal * discount) / 100 : parseFloat(discount) || 0;
  const taxableAmount = subtotal - discountAmount;
  const cgstAmount = (taxableAmount * cgst) / 100;
  const sgstAmount = (taxableAmount * sgst) / 100;
  const grandTotal = taxableAmount + cgstAmount + sgstAmount;

  return (
    <div className="billing-container fadeInUp">
      <div className="billing-header">
        <div>
          <h2 className="section-title">Create New Invoice</h2>
          <p className="text-muted" style={{ fontSize: '13px', marginTop: '4px' }}>Fill in the details below to generate a new invoice.</p>
        </div>
        <div className="billing-actions">
          <button className="btn-outline">
            <IconSave size={16} /> Save Draft
          </button>
          <button className="btn-primary-solid">
            <IconSend size={16} /> Generate Invoice
          </button>
        </div>
      </div>

      <div className="billing-card">
        {/* Top Section: Details */}
        <div className="billing-meta-grid">
          <div className="form-group">
            <label className="form-label">Invoice Number</label>
            <input type="text" className="form-input" value={invoiceNo} readOnly title="Auto-incremented (Format configurable in settings)" style={{ backgroundColor: 'var(--clr-surface-hover)', cursor: 'not-allowed' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Invoice Date</label>
            <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input type="date" className="form-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Customer Name</label>
            <input type="text" className="form-input" placeholder="e.g. Acme Corp" value={customer} onChange={(e) => setCustomer(e.target.value)} />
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
                <th style={{ width: '40%' }}>Product/Description</th>
                <th style={{ width: '15%' }}>Quantity</th>
                <th style={{ width: '20%' }}>Rate (₹)</th>
                <th style={{ width: '20%' }}>Amount (₹)</th>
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
                          placeholder="Select product..." 
                          value={item.name} 
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                        />
                        <IconChevronDown size={14} className="billing-product-icon" />
                      </div>
                      {activeDropdown === item.id && (
                        <div className="billing-dropdown">
                          {mockInventory.map(prod => (
                            <div key={prod.id} className="billing-dropdown-item" onClick={() => selectProduct(item.id, prod)}>
                              <span>{prod.name}</span>
                              <span className="text-muted">₹{prod.price}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <input type="number" min="1" className="form-input" value={item.qty} onChange={(e) => updateItem(item.id, 'qty', e.target.value)} />
                  </td>
                  <td>
                    <input type="number" min="0" className="form-input" value={item.rate} readOnly title="Rate is locked per product" style={{ backgroundColor: 'var(--clr-surface-hover)', cursor: 'not-allowed' }} />
                  </td>
                  <td>
                    <div className="billing-amount">₹{item.amount.toFixed(2)}</div>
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
            <div className="billing-total-row">
              <span className="billing-tax-label">
                Discount 
                <select className="form-input billing-tax-input" style={{ width: 'auto', padding: '6px 4px', fontSize: '13px' }} value={discountType} onChange={(e) => setDiscountType(e.target.value)}>
                  <option value="percent">%</option>
                  <option value="flat">₹</option>
                </select>
                <input type="number" min="0" className="form-input billing-tax-input" value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
            <div className="billing-total-row">
              <span className="billing-tax-label">
                CGST (%) 
                <input type="number" min="0" max="100" className="form-input billing-tax-input" value={cgst} onChange={(e) => setCgst(e.target.value)} />
              </span>
              <span>+₹{cgstAmount.toFixed(2)}</span>
            </div>
            <div className="billing-total-row">
              <span className="billing-tax-label">
                SGST (%) 
                <input type="number" min="0" max="100" className="form-input billing-tax-input" value={sgst} onChange={(e) => setSgst(e.target.value)} />
              </span>
              <span>+₹{sgstAmount.toFixed(2)}</span>
            </div>
            <div className="billing-total-row billing-grand-total">
              <span className="billing-grand-total-label">Grand Total</span>
              <span className="billing-grand-total-value">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
