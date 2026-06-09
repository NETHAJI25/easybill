import React, { useState } from 'react';
import './dashboard.css';

// SVG Icons
const Icon = ({ children, size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    {children}
  </svg>
);
const IconSearch = (p) => <Icon {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></Icon>;
const IconPlus = (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Icon>;
const IconFilter = (p) => <Icon {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></Icon>;
const IconBox = (p) => <Icon {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></Icon>;
const IconAlertTriangle = (p) => <Icon {...p}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></Icon>;
const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></Icon>;
const IconList = (p) => <Icon {...p}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></Icon>;
const IconGrid = (p) => <Icon {...p}><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></Icon>;
const IconUpload = (p) => <Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></Icon>;
const IconDownload = (p) => <Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></Icon>;
const IconImage = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></Icon>;

// Mock Inventory Data
const initialInventory = [
  { id: "PRD-201", name: "Wireless Mouse", category: "Electronics", stock: 14, price: 1200, status: "Low Stock", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80", description: "Ergonomic wireless mouse with 2.4GHz USB receiver. Features 3 adjustable DPI levels and up to 18 months of battery life." },
  { id: "PRD-202", name: "Mechanical Keyboard", category: "Electronics", stock: 45, price: 4500, status: "In Stock", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80", description: "RGB backlit mechanical gaming keyboard with tactile blue switches. Aluminum frame construction for maximum durability." },
  { id: "PRD-203", name: "27-inch Monitor", category: "Displays", stock: 8, price: 18000, status: "Low Stock", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80" },
  { id: "PRD-204", name: "USB-C Hub", category: "Accessories", stock: 0, price: 2100, status: "Out of Stock", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80" },
  { id: "PRD-205", name: "Laptop Stand", category: "Accessories", stock: 120, price: 1500, status: "In Stock", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c3f3f?w=400&q=80" },
  { id: "PRD-206", name: "Noise Cancelling Headphones", category: "Audio", stock: 32, price: 8500, status: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
  { id: "PRD-207", name: "Webcam 1080p", category: "Electronics", stock: 3, price: 3200, status: "Low Stock", image: "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=400&q=80" },
  { id: "PRD-208", name: "Ergonomic Office Chair", category: "Furniture", stock: 12, price: 15500, status: "In Stock", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&q=80" },
  { id: "PRD-209", name: "Bluetooth Speaker", category: "Audio", stock: 0, price: 4200, status: "Out of Stock", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80" },
  { id: "PRD-210", name: "1TB NVMe SSD", category: "Components", stock: 55, price: 6800, status: "In Stock", image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80" },
  { id: "PRD-211", name: "Gaming Mouse Pad", category: "Accessories", stock: 85, price: 900, status: "In Stock", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80" },
  { id: "PRD-212", name: "Dual Monitor Arm", category: "Accessories", stock: 5, price: 5400, status: "Low Stock", image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=400&q=80" },
  { id: "PRD-213", name: "Smart Watch", category: "Wearables", stock: 22, price: 12500, status: "In Stock", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80" },
  { id: "PRD-214", name: "Wireless Earbuds", category: "Audio", stock: 65, price: 3800, status: "In Stock", image: "https://images.unsplash.com/photo-1572569438065-1c3905fec238?w=400&q=80" },
  { id: "PRD-215", name: "HD Projector", category: "Displays", stock: 2, price: 24000, status: "Low Stock", image: "https://images.unsplash.com/photo-1535016120720-40c746a47ea6?w=400&q=80" },
  { id: "PRD-216", name: "Power Bank 20000mAh", category: "Accessories", stock: 0, price: 1800, status: "Out of Stock", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80" },
  { id: "PRD-217", name: "Graphics Tablet", category: "Electronics", stock: 18, price: 9500, status: "In Stock", image: "https://images.unsplash.com/photo-1560428586-44485ce0353c?w=400&q=80" },
];

export default function Inventory({ simulateNewUser }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [viewMode, setViewMode] = useState("list");
  const [activeTab, setActiveTab] = useState("basic");
  const [hasBatch, setHasBatch] = useState(false);
  const [hasExpiry, setHasExpiry] = useState(false);
  const [customFields, setCustomFields] = useState([]);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportColumns, setExportColumns] = useState({ sku: true, name: true, category: true, stock: true, price: true, status: true, supplier: false });

  const inventoryData = simulateNewUser ? [] : initialInventory;

  const filteredData = inventoryData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const totalProducts = inventoryData.length;
  const lowStockCount = inventoryData.filter(i => i.status === "Low Stock").length;
  const outOfStockCount = inventoryData.filter(i => i.status === "Out of Stock").length;
  const totalValue = inventoryData.reduce((acc, curr) => acc + (curr.stock * curr.price), 0);

  return (
    <div className="inventory-page">
      {/* Stats Header */}
      <div className="stats-header" style={{ marginBottom: '8px' }}>
        <h2 className="section-title">Inventory Overview</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-outline" onClick={() => setIsImportModalOpen(true)}>
            <IconUpload size={16} />
            Import
          </button>
          <button className="btn-outline" onClick={() => setIsExportModalOpen(true)}>
            <IconDownload size={16} />
            Export
          </button>
          <button className="btn-primary-solid" onClick={() => { 
            setEditingProduct(null); 
            setActiveTab("basic");
            setHasBatch(false);
            setHasExpiry(false);
            setCustomFields([]);
            setIsAddProductModalOpen(true); 
          }}>
            <IconPlus size={16} />
            Add Product
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card__shimmer" />
          <div className="stat-card__corner stat-card__corner--revenue" />
          <div className="stat-card__header">
             <div className="stat-card__icon stat-card__icon--revenue"><IconBox size={20} /></div>
             <span className="stat-card__label">Total Products</span>
          </div>
          <div className="stat-card__value">{totalProducts}</div>
          <div className="stat-card__footer">
             <span className="stat-card__badge stat-card__badge--up">
                +12%
             </span>
             <span className="stat-card__sub">vs last month</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card__shimmer" />
          <div className="stat-card__corner stat-card__corner--warning" />
          <div className="stat-card__header">
             <div className="stat-card__icon stat-card__icon--warning"><IconAlertTriangle size={20} /></div>
             <span className="stat-card__label">Low Stock Alerts</span>
          </div>
          <div className="stat-card__value">{lowStockCount}</div>
          <div className="stat-card__footer">
             <span className={`stat-card__badge ${lowStockCount > 0 ? "stat-card__badge--down" : "stat-card__badge--up"}`}>
                {lowStockCount} items
             </span>
             <span className="stat-card__sub">need attention</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__shimmer" />
          <div className="stat-card__corner stat-card__corner--profit" />
          <div className="stat-card__header">
             <div className="stat-card__icon stat-card__icon--profit"><IconBox size={20} /></div>
             <span className="stat-card__label">Total Value</span>
          </div>
          <div className="stat-card__value">₹{(totalValue / 1000).toFixed(1)}k</div>
          <div className="stat-card__footer">
             <span className="stat-card__badge stat-card__badge--up">
                +2.4%
             </span>
             <span className="stat-card__sub">vs last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__shimmer" />
          <div className="stat-card__corner" style={{ background: 'linear-gradient(135deg, transparent 50%, rgba(239, 68, 68, 0.2) 50%)' }} />
          <div className="stat-card__header">
             <div className="stat-card__icon" style={{ color: 'var(--clr-danger)', backgroundColor: 'var(--clr-danger-bg)' }}><IconAlertTriangle size={20} /></div>
             <span className="stat-card__label">Out of Stock</span>
          </div>
          <div className="stat-card__value">{outOfStockCount}</div>
          <div className="stat-card__footer">
             <span className={`stat-card__badge ${outOfStockCount > 0 ? "stat-card__badge--down" : "stat-card__badge--up"}`}>
                {outOfStockCount} items
             </span>
             <span className="stat-card__sub">require restock</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="invoices-card">
         <div className="invoices-card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
               <div className="invoices-card__title">Product Catalog</div>
               <div className="invoices-card__subtitle">Manage your inventory items</div>
            </div>
            
            <div className="inventory-toolbar__left" style={{ flex: 'none', width: 'auto', display: 'flex', gap: '16px', alignItems: 'center' }}>
               <div className="view-toggle-group">
                 <button className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} title="List View">
                   <IconList size={16} />
                 </button>
                 <button className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} title="Grid View">
                   <IconGrid size={16} />
                 </button>
               </div>
               
               <div className="inventory-search" style={{ minWidth: '240px' }}>
                  <IconSearch size={16} className="inventory-search__icon" />
                  <input 
                     type="text" 
                     placeholder="Search by SKU or Name..." 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="inventory-search__input"
                  />
               </div>
               <div className="inventory-filter">
                  <IconFilter size={16} className="inventory-filter__icon" />
                  <select value={filter} onChange={(e) => setFilter(e.target.value)} className="inventory-filter__select">
                    <option value="All">All Statuses</option>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
               </div>
            </div>
         </div>

         {viewMode === 'list' ? (
           <table className="invoices-table">
              <thead>
                 <tr>
                    <th>SKU</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th></th>
                 </tr>
              </thead>
              <tbody>
                 {filteredData.length > 0 ? (
                   filteredData.map(item => (
                     <tr key={item.id}>
                       <td className="invoices-table__id">{item.id}</td>
                       <td className="invoices-table__customer">{item.name}</td>
                       <td className="invoices-table__amount" style={{fontWeight: 400}}>{item.category}</td>
                       <td className="invoices-table__amount">{item.stock} units</td>
                       <td className="invoices-table__amount">₹{item.price.toLocaleString('en-IN')}</td>
                       <td>
                          <span className={`status-badge status-badge--${item.status.toLowerCase().replace(/ /g, '-')}`}>
                             <span className="status-badge__dot" />
                             {item.status}
                          </span>
                       </td>
                       <td style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center', height: '100%', minHeight: '60px' }}>
                          <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => setViewingProduct(item)}>View</button>
                          <button className="invoices-table__view-btn" onClick={() => { 
                            setEditingProduct(item); 
                            setActiveTab("basic");
                            setHasBatch(false);
                            setHasExpiry(false);
                            setCustomFields([]);
                            setIsAddProductModalOpen(true); 
                          }}>Edit</button>
                       </td>
                     </tr>
                   ))
                 ) : (
                   <tr>
                     <td colSpan="7">
                        <div className="empty-state" style={{ padding: '40px 0' }}>
                          <div className="empty-state__icon-wrapper">
                            <div className="empty-state__icon"><IconBox size={24} /></div>
                          </div>
                          <div className="empty-state__title">No products found</div>
                          <div className="empty-state__desc">
                            {simulateNewUser ? "Start managing your inventory by adding a product." : "Adjust your search or filter to find products."}
                          </div>
                          {simulateNewUser && <button className="empty-state__btn">Add Product</button>}
                        </div>
                     </td>
                   </tr>
                 )}
              </tbody>
           </table>
         ) : (
           <div className="products-grid">
             {filteredData.length > 0 ? (
               filteredData.map(item => (
                 <div key={item.id} className="product-card" onClick={() => setViewingProduct(item)} style={{ cursor: 'pointer' }}>
                   <div className="product-card__image" style={{ backgroundImage: `url(${item.image})` }}>
                      <span className={`status-badge status-badge--${item.status.toLowerCase().replace(/ /g, '-')}`} style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                         <span className="status-badge__dot" />
                         {item.status}
                      </span>
                   </div>
                   <div className="product-card__content">
                      <div className="product-card__category">{item.category}</div>
                      <div className="product-card__title">{item.name}</div>
                      <div className="product-card__sku">{item.id}</div>
                      
                      <div className="product-card__footer">
                         <div>
                           <div className="product-card__price">₹{item.price.toLocaleString('en-IN')}</div>
                           <div className="product-card__stock">{item.stock} units left</div>
                         </div>
                         <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={(e) => { 
                           e.stopPropagation();
                           setEditingProduct(item); 
                           setActiveTab("basic");
                           setHasBatch(false);
                           setHasExpiry(false);
                           setCustomFields([]);
                           setIsAddProductModalOpen(true); 
                         }}>Edit</button>
                      </div>
                   </div>
                 </div>
               ))
             ) : (
               <div className="empty-state" style={{ padding: '40px 0', gridColumn: '1 / -1' }}>
                 <div className="empty-state__icon-wrapper">
                   <div className="empty-state__icon"><IconBox size={24} /></div>
                 </div>
                 <div className="empty-state__title">No products found</div>
                 <div className="empty-state__desc">
                   {simulateNewUser ? "Start managing your inventory by adding a product." : "Adjust your search or filter to find products."}
                 </div>
                 {simulateNewUser && <button className="empty-state__btn">Add Product</button>}
               </div>
             )}
           </div>
         )}
      </div>

      {/* Add / Edit Product Modal */}
      {isAddProductModalOpen && (
        <div className="kpi-modal-overlay" onClick={() => setIsAddProductModalOpen(false)}>
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px' }}>
            <div className="kpi-modal__header">
              <div className="kpi-modal__title-group">
                <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>
                <p>{editingProduct ? "Modify the details of your inventory item." : "Enter comprehensive details for the new inventory item."}</p>
              </div>
              <button className="kpi-modal__close" onClick={() => setIsAddProductModalOpen(false)}>
                <IconX size={20} />
              </button>
            </div>
            
            <div className="modal-tabs">
              <button 
                className={`modal-tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
                onClick={() => setActiveTab('basic')}
              >
                Basic Details
              </button>
              <button 
                className={`modal-tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
                onClick={() => setActiveTab('advanced')}
              >
                Advanced & Custom
              </button>
            </div>

            <div style={{ padding: '24px' }}>
              {activeTab === 'basic' ? (
                <div className="modal-split-layout" style={{ padding: 0 }}>
                  <div className="modal-split-column">
                    <div className="image-upload-zone" style={{ backgroundImage: editingProduct && editingProduct.image ? `url(${editingProduct.image})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                      {!editingProduct?.image && (
                        <>
                          <div className="image-upload-zone__icon"><IconImage size={32} /></div>
                          <div className="image-upload-zone__text">Drag & drop product image here</div>
                          <div className="image-upload-zone__subtext">or click to browse</div>
                        </>
                      )}
                    </div>

                    <div style={{ marginTop: '20px' }}>
                      <label className="modal-field-label">Product Name</label>
                      <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. Ergonomic Chair" defaultValue={editingProduct?.name || ""} />
                    </div>
                    
                    <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">SKU</label>
                        <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px', background: 'var(--clr-border-light)', color: 'var(--clr-text-muted)', cursor: 'not-allowed' }} value={editingProduct?.id || `PRD-${totalProducts + 201}`} readOnly />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Category</label>
                        <div className="inventory-filter">
                          <select className="inventory-filter__select" style={{ width: '100%', paddingLeft: '12px' }} defaultValue={editingProduct?.category || "Furniture"}>
                            <option>Furniture</option>
                            <option>Electronics</option>
                            <option>Accessories</option>
                            <option>Audio</option>
                            <option>Displays</option>
                            <option>Components</option>
                            <option>Wearables</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-split-column">
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Price (₹)</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.price || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Tax / GST %</label>
                        <div className="inventory-filter">
                          <select className="inventory-filter__select" style={{ width: '100%', paddingLeft: '12px' }}>
                            <option>18% GST</option>
                            <option>12% GST</option>
                            <option>5% GST</option>
                            <option>Exempt</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Initial Stock</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.stock || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Unit Type</label>
                        <div className="inventory-filter">
                          <select className="inventory-filter__select" style={{ width: '100%', paddingLeft: '12px' }}>
                            <option>Pieces (pcs)</option>
                            <option>Kilograms (kg)</option>
                            <option>Liters (L)</option>
                            <option>Boxes</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ marginTop: '16px' }}>
                      <label className="modal-field-label">Description / Notes</label>
                      <textarea className="inventory-search__input" style={{ padding: '12px', minHeight: '100px', resize: 'vertical' }} placeholder="Add product description..." />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="modal-split-layout" style={{ padding: 0 }}>
                  <div className="modal-split-column">
                    <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)' }}>Supplier Information</h4>
                    <div style={{ marginBottom: '16px' }}>
                      <label className="modal-field-label">Supplier Name</label>
                      <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. ABC Supplies Ltd." />
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Supplier Phone</label>
                        <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. +91 98765 43210" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Supplier Email</label>
                        <input type="email" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. contact@supplier.com" />
                      </div>
                    </div>

                    <div style={{ marginTop: '32px', borderTop: '1px solid var(--clr-border-light)', paddingTop: '24px' }}>
                      <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)' }}>Tracking Options</h4>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }}>
                        <input type="checkbox" className="export-checkbox-input" checked={hasBatch} onChange={(e) => setHasBatch(e.target.checked)} />
                        <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--clr-text)' }}>Track Batch / Lot Number</span>
                      </label>
                      {hasBatch && (
                        <div style={{ marginBottom: '20px', paddingLeft: '28px' }}>
                          <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. BT-99201" />
                        </div>
                      )}

                      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }}>
                        <input type="checkbox" className="export-checkbox-input" checked={hasExpiry} onChange={(e) => setHasExpiry(e.target.checked)} />
                        <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--clr-text)' }}>Track Expiry Date</span>
                      </label>
                      {hasExpiry && (
                        <div style={{ marginBottom: '16px', paddingLeft: '28px' }}>
                          <input type="date" className="inventory-search__input" style={{ paddingLeft: '12px', color: 'var(--clr-text)' }} />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="modal-split-column">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', margin: 0, color: 'var(--clr-text)' }}>Custom Fields</h4>
                      <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => setCustomFields([...customFields, { key: '', value: '' }])}>
                        + Add Field
                      </button>
                    </div>
                    
                    {customFields.length === 0 ? (
                      <div className="empty-state" style={{ padding: '24px 0', border: '1px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
                        <div className="empty-state__desc" style={{ marginBottom: '8px' }}>No additional details tracked.</div>
                        <p style={{ fontSize: '11px', color: 'var(--clr-text-muted)' }}>Add custom fields to track properties like Color, Weight, Material, etc.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {customFields.map((field, index) => (
                          <div key={index} className="custom-field-row" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <input 
                              type="text" 
                              className="inventory-search__input" 
                              style={{ paddingLeft: '12px', flex: 1 }} 
                              placeholder="e.g. Color" 
                              value={field.key}
                              onChange={(e) => {
                                const newFields = [...customFields];
                                newFields[index].key = e.target.value;
                                setCustomFields(newFields);
                              }}
                            />
                            <span style={{ color: 'var(--clr-text-muted)' }}>:</span>
                            <input 
                              type="text" 
                              className="inventory-search__input" 
                              style={{ paddingLeft: '12px', flex: 1 }} 
                              placeholder="e.g. Red" 
                              value={field.value}
                              onChange={(e) => {
                                const newFields = [...customFields];
                                newFields[index].value = e.target.value;
                                setCustomFields(newFields);
                              }}
                            />
                            <button 
                              className="custom-field-btn" 
                              onClick={() => {
                                const newFields = [...customFields];
                                newFields.splice(index, 1);
                                setCustomFields(newFields);
                              }}
                            >
                              <IconX size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="kpi-modal__footer" style={{ borderTop: '1px solid var(--clr-border)', padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setIsAddProductModalOpen(false)}>Cancel</button>
              <button className="btn-primary-solid" onClick={() => setIsAddProductModalOpen(false)}>
                {editingProduct ? "Save Changes" : "Save Product"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {isImportModalOpen && (
        <div className="kpi-modal-overlay" onClick={() => setIsImportModalOpen(false)}>
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="kpi-modal__header">
              <div className="kpi-modal__title-group">
                <h3>Import Inventory</h3>
                <p>Upload your inventory data in CSV format.</p>
              </div>
              <button className="kpi-modal__close" onClick={() => setIsImportModalOpen(false)}>
                <IconX size={20} />
              </button>
            </div>
            
            <div style={{ padding: '24px' }}>
              <div className="image-upload-zone" style={{ padding: '48px 24px' }}>
                <div className="image-upload-zone__icon"><IconUpload size={40} /></div>
                <div className="image-upload-zone__text">Drag & drop your CSV file here</div>
                <div className="image-upload-zone__subtext">or click to browse from your computer</div>
              </div>
              
              <div style={{ marginTop: '24px', background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--clr-text)', marginBottom: '8px' }}>Instructions & Format</h4>
                <p style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '12px', lineHeight: 1.5 }}>
                  Ensure your CSV file contains the exact headers shown below. Columns left blank will use default values.
                </p>
                <div style={{ background: 'var(--clr-bg)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--clr-border-light)', fontFamily: 'monospace', fontSize: '11px', color: 'var(--clr-text-secondary)', overflowX: 'auto', whiteSpace: 'nowrap' }}>
                  SKU, Product Name, Category, Stock, Unit Type, Price, GST %, Supplier, Image URL
                </div>
              </div>
            </div>

            <div className="kpi-modal__footer" style={{ borderTop: '1px solid var(--clr-border)', padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setIsImportModalOpen(false)}>Cancel</button>
              <button className="btn-primary-solid" onClick={() => setIsImportModalOpen(false)}>Process Import</button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {isExportModalOpen && (
        <div className="kpi-modal-overlay" onClick={() => setIsExportModalOpen(false)}>
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
            <div className="kpi-modal__header">
              <div className="kpi-modal__title-group">
                <h3>Export Inventory</h3>
                <p>Select the columns you want to export.</p>
              </div>
              <button className="kpi-modal__close" onClick={() => setIsExportModalOpen(false)}>
                <IconX size={20} />
              </button>
            </div>
            
            <div style={{ padding: '24px' }}>
              <div className="export-checkbox-list">
                {Object.entries(exportColumns).map(([key, value]) => (
                  <label key={key} className="export-checkbox-item">
                    <input 
                      type="checkbox" 
                      checked={value} 
                      onChange={() => setExportColumns(prev => ({...prev, [key]: !prev[key]}))} 
                      className="export-checkbox-input"
                    />
                    <span className="export-checkbox-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="kpi-modal__footer" style={{ borderTop: '1px solid var(--clr-border)', padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setIsExportModalOpen(false)}>Cancel</button>
              <button className="btn-primary-solid" onClick={() => setIsExportModalOpen(false)}>
                <IconDownload size={16} /> Download CSV
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Product Modal */}
      {viewingProduct && (
        <div className="kpi-modal-overlay" onClick={() => setViewingProduct(null)}>
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
            <div className="kpi-modal__header" style={{ flexShrink: 0 }}>
              <div className="kpi-modal__title-group">
                <h3>Product Details</h3>
              </div>
              <button className="kpi-modal__close" onClick={() => setViewingProduct(null)}>
                <IconX size={20} />
              </button>
            </div>
            
            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '8px', backgroundImage: `url(${viewingProduct.image})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: 'var(--clr-surface-hover)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--clr-primary)', textTransform: 'uppercase', marginBottom: '4px' }}>{viewingProduct.category}</div>
                  <h2 style={{ fontSize: '20px', color: 'var(--clr-text)', margin: '0 0 8px 0' }}>{viewingProduct.name}</h2>
                  <div style={{ fontSize: '13px', color: 'var(--clr-text-muted)', marginBottom: '16px' }}>SKU: {viewingProduct.id}</div>
                  <span className={`status-badge status-badge--${viewingProduct.status.toLowerCase().replace(/ /g, '-')}`}>
                     <span className="status-badge__dot" />
                     {viewingProduct.status}
                  </span>
                </div>
              </div>
              
              <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                 <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                   <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Price</div>
                   <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--clr-text)' }}>₹{viewingProduct.price?.toLocaleString('en-IN') || "0"}</div>
                 </div>
                 <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                   <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Current Stock</div>
                   <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--clr-text)' }}>{viewingProduct.stock} {viewingProduct.unitType || 'units'}</div>
                 </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)', borderBottom: '1px solid var(--clr-border)', paddingBottom: '8px' }}>Additional Information</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '14px' }}>
                  <div><span style={{ color: 'var(--clr-text-muted)' }}>Tax / GST:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.tax || '18% GST'}</span></div>
                  <div><span style={{ color: 'var(--clr-text-muted)' }}>Batch No:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.batchNo || 'N/A'}</span></div>
                  <div><span style={{ color: 'var(--clr-text-muted)' }}>Expiry Date:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.expiryDate || 'N/A'}</span></div>
                  {viewingProduct.description && (
                    <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
                      <span style={{ color: 'var(--clr-text-muted)', display: 'block', marginBottom: '4px' }}>Description:</span> 
                      <span style={{ color: 'var(--clr-text)', lineHeight: '1.6' }}>{viewingProduct.description}</span>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)', borderBottom: '1px solid var(--clr-border)', paddingBottom: '8px' }}>Supplier Details</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '14px' }}>
                  <div style={{ gridColumn: '1 / -1' }}><span style={{ color: 'var(--clr-text-muted)' }}>Name:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.supplierName || 'Not Provided'}</span></div>
                  <div><span style={{ color: 'var(--clr-text-muted)' }}>Phone:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.supplierPhone || 'Not Provided'}</span></div>
                  <div><span style={{ color: 'var(--clr-text-muted)' }}>Email:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.supplierEmail || 'Not Provided'}</span></div>
                </div>
              </div>

              {viewingProduct.customFields && viewingProduct.customFields.length > 0 && (
                <div style={{ marginTop: '32px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)', borderBottom: '1px solid var(--clr-border)', paddingBottom: '8px' }}>Custom Properties</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '14px', background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                    {viewingProduct.customFields.map((field, idx) => (
                      <div key={idx}><span style={{ color: 'var(--clr-text-muted)' }}>{field.key}:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{field.value}</span></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="kpi-modal__footer" style={{ flexShrink: 0, borderTop: '1px solid var(--clr-border)', padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setViewingProduct(null)}>Close</button>
              <button className="btn-primary-solid" onClick={() => {
                setEditingProduct(viewingProduct);
                setViewingProduct(null);
                setActiveTab("basic");
                setHasBatch(!!viewingProduct.batchNo);
                setHasExpiry(!!viewingProduct.expiryDate);
                setCustomFields(viewingProduct.customFields || []);
                setIsAddProductModalOpen(true);
              }}>
                Edit Product
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
