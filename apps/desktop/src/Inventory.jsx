import React, { useState, useEffect, useRef } from 'react';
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
const IconTrash = (p) => <Icon {...p}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></Icon>;
const IconPrinter = (p) => <Icon {...p}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></Icon>;
const IconTag = (p) => <Icon {...p}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></Icon>;
const IconClock = (p) => <Icon {...p}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></Icon>;
const IconCheckSquare = (p) => <Icon {...p}><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></Icon>;
const IconSquare = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></Icon>;
const IconEdit = (p) => <Icon {...p}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></Icon>;

// Mock Inventory Data
const generateHistory = (stock) => {
  return [
    { date: "2026-06-01", action: "Initial Stock", qty: stock + 10 },
    { date: "2026-06-05", action: "Sale", qty: -10 }
  ];
};

const initialInventory = [
  { id: "PRD-201", name: "Wireless Mouse", category: "Electronics", stock: 14, price: 1200, costPrice: 800, lowStockThreshold: 15, barcode: "8901234567890", location: "Aisle 4, Shelf B", status: "Low Stock", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80", description: "Ergonomic wireless mouse with 2.4GHz USB receiver. Features 3 adjustable DPI levels and up to 18 months of battery life.", history: generateHistory(14) },
  { id: "PRD-202", name: "Mechanical Keyboard", category: "Electronics", stock: 45, price: 4500, costPrice: 2800, lowStockThreshold: 10, barcode: "8901234567891", location: "Aisle 4, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80", description: "RGB backlit mechanical gaming keyboard with tactile blue switches. Aluminum frame construction for maximum durability.", history: generateHistory(45) },
  { id: "PRD-203", name: "27-inch Monitor", category: "Displays", stock: 8, price: 18000, costPrice: 12500, lowStockThreshold: 10, barcode: "8901234567892", location: "Aisle 1, Shelf A", status: "Low Stock", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80", history: generateHistory(8) },
  { id: "PRD-204", name: "USB-C Hub", category: "Accessories", stock: 0, price: 2100, costPrice: 900, lowStockThreshold: 20, barcode: "8901234567893", location: "Aisle 5, Shelf A", status: "Out of Stock", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80", history: generateHistory(0) },
  { id: "PRD-205", name: "Laptop Stand", category: "Accessories", stock: 120, price: 1500, costPrice: 650, lowStockThreshold: 30, barcode: "8901234567894", location: "Aisle 5, Shelf B", status: "In Stock", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c3f3f?w=400&q=80", history: generateHistory(120) },
  { id: "PRD-206", name: "Noise Cancelling Headphones", category: "Audio", stock: 32, price: 8500, costPrice: 5000, lowStockThreshold: 15, barcode: "8901234567895", location: "Aisle 2, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", history: generateHistory(32) },
  { id: "PRD-207", name: "Webcam 1080p", category: "Electronics", stock: 3, price: 3200, costPrice: 1500, lowStockThreshold: 10, barcode: "8901234567896", location: "Aisle 4, Shelf A", status: "Low Stock", image: "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=400&q=80", history: generateHistory(3) },
  { id: "PRD-208", name: "Ergonomic Office Chair", category: "Furniture", stock: 12, price: 15500, costPrice: 9000, lowStockThreshold: 5, barcode: "8901234567897", location: "Warehouse B", status: "In Stock", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&q=80", history: generateHistory(12) },
  { id: "PRD-209", name: "Bluetooth Speaker", category: "Audio", stock: 0, price: 4200, costPrice: 2000, lowStockThreshold: 10, barcode: "8901234567898", location: "Aisle 2, Shelf B", status: "Out of Stock", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", history: generateHistory(0) },
  { id: "PRD-210", name: "1TB NVMe SSD", category: "Components", stock: 55, price: 6800, costPrice: 4200, lowStockThreshold: 20, barcode: "8901234567899", location: "Aisle 3, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80", history: generateHistory(55) },
  { id: "PRD-211", name: "Gaming Mouse Pad", category: "Accessories", stock: 85, price: 900, costPrice: 350, lowStockThreshold: 20, barcode: "8901234567900", location: "Aisle 5, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80", history: generateHistory(85) },
  { id: "PRD-212", name: "Dual Monitor Arm", category: "Accessories", stock: 5, price: 5400, costPrice: 3200, lowStockThreshold: 10, barcode: "8901234567901", location: "Aisle 1, Shelf B", status: "Low Stock", image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=400&q=80", history: generateHistory(5) },
  { id: "PRD-213", name: "Smart Watch", category: "Wearables", stock: 22, price: 12500, costPrice: 7000, lowStockThreshold: 10, barcode: "8901234567902", location: "Aisle 6, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80", history: generateHistory(22) },
  { id: "PRD-214", name: "Wireless Earbuds", category: "Audio", stock: 65, price: 3800, costPrice: 1500, lowStockThreshold: 20, barcode: "8901234567903", location: "Aisle 2, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1572569438065-1c3905fec238?w=400&q=80", history: generateHistory(65) },
  { id: "PRD-215", name: "HD Projector", category: "Displays", stock: 2, price: 24000, costPrice: 15000, lowStockThreshold: 5, barcode: "8901234567904", location: "Aisle 1, Shelf C", status: "Low Stock", image: "https://images.unsplash.com/photo-1535016120720-40c746a47ea6?w=400&q=80", history: generateHistory(2) },
  { id: "PRD-216", name: "Power Bank 20000mAh", category: "Accessories", stock: 0, price: 1800, costPrice: 800, lowStockThreshold: 15, barcode: "8901234567905", location: "Aisle 5, Shelf D", status: "Out of Stock", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80", history: generateHistory(0) },
  { id: "PRD-217", name: "Graphics Tablet", category: "Electronics", stock: 18, price: 9500, costPrice: 6000, lowStockThreshold: 10, barcode: "8901234567906", location: "Aisle 4, Shelf D", status: "In Stock", image: "https://images.unsplash.com/photo-1560428586-44485ce0353c?w=400&q=80", history: generateHistory(18) },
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
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [viewProductTab, setViewProductTab] = useState("details");
  const [isBulkEditModalOpen, setIsBulkEditModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);

  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [selectedAddCategory, setSelectedAddCategory] = useState("Furniture");
  const addCategoryRef = useRef(null);

  const [bulkCategoryOpen, setBulkCategoryOpen] = useState(false);
  const [selectedBulkCategory, setSelectedBulkCategory] = useState("-- No Change --");
  const bulkCategoryRef = useRef(null);

  useEffect(() => {
    if (editingProduct) {
      setSelectedAddCategory(editingProduct.category || "Furniture");
    } else {
      setSelectedAddCategory("Furniture");
    }
  }, [editingProduct]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
      if (addCategoryRef.current && !addCategoryRef.current.contains(event.target)) {
        setAddCategoryOpen(false);
      }
      if (bulkCategoryRef.current && !bulkCategoryRef.current.contains(event.target)) {
        setBulkCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const inventoryData = simulateNewUser ? [] : initialInventory;

  const filteredData = inventoryData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const toggleSelectAll = () => {
    if (selectedProductIds.length === filteredData.length) {
      setSelectedProductIds([]);
    } else {
      setSelectedProductIds(filteredData.map(i => i.id));
    }
  };

  const toggleSelectProduct = (e, id) => {
    e.stopPropagation();
    if (selectedProductIds.includes(id)) {
      setSelectedProductIds(prev => prev.filter(pId => pId !== id));
    } else {
      setSelectedProductIds(prev => [...prev, id]);
    }
  };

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
            {selectedProductIds.length > 0 && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '6px 16px', backgroundColor: 'var(--clr-primary-bg)', borderRadius: 'var(--radius-full)', border: '1px solid rgba(99, 102, 241, 0.2)', boxShadow: '0 2px 8px rgba(99, 102, 241, 0.1)' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--clr-primary)', marginRight: '4px' }}>{selectedProductIds.length} selected</span>
                
                {selectedProductIds.length < filteredData.length && (
                  <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={toggleSelectAll}>
                    Select All
                  </button>
                )}
                <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => setSelectedProductIds([])}>
                  Unselect
                </button>
                
                <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--clr-primary-light)', margin: '0 4px' }} />
                
                <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => window.print()}>
                  <IconPrinter size={14} style={{ marginRight: '4px' }} /> Print
                </button>
                {selectedProductIds.length === 1 && (
                  <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => {
                    const item = inventoryData.find(i => i.id === selectedProductIds[0]);
                    setEditingProduct(item);
                    setActiveTab("basic");
                    setHasBatch(false);
                    setHasExpiry(false);
                    setCustomFields([]);
                    setIsAddProductModalOpen(true);
                  }}>
                    <IconEdit size={14} style={{ marginRight: '4px' }} /> Edit
                  </button>
                )}
                {selectedProductIds.length > 1 && (
                  <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => setIsBulkEditModalOpen(true)}>
                    <IconEdit size={14} style={{ marginRight: '4px' }} /> Bulk Edit
                  </button>
                )}
                <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '11px', borderRadius: 'var(--radius-full)', background: 'white', color: 'var(--clr-danger)', borderColor: 'rgba(239, 68, 68, 0.3)', fontWeight: 600 }} onClick={() => setSelectedProductIds([])}>
                  <IconTrash size={14} style={{ marginRight: '4px' }} /> Delete
                </button>
              </div>
            )}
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
            <div className="inventory-filter" ref={filterRef} style={{ position: 'relative' }}>
              <IconFilter size={16} className="inventory-filter__icon" style={{ zIndex: 1 }} />
              <div 
                className="inventory-filter__select" 
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  cursor: 'pointer', paddingLeft: '36px', paddingRight: '12px', 
                  height: '36px', border: '1px solid var(--clr-border)', 
                  borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                  minWidth: '150px', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                }}
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <span>{filter === 'All' ? 'All Statuses' : filter}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: isFilterOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>

              {isFilterOpen && (
                <div 
                  style={{ 
                    position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: '100%', 
                    backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)', 
                    borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                    zIndex: 100, overflowY: 'auto', overflowX: 'hidden', maxHeight: '180px' 
                  }}
                >
                  {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((status, idx) => (
                    <div 
                      key={status}
                      style={{ 
                        padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                        backgroundColor: filter === status ? 'var(--clr-primary-bg)' : 'transparent', 
                        color: filter === status ? 'var(--clr-primary)' : 'var(--clr-text)', 
                        fontWeight: filter === status ? 600 : 400,
                        borderBottom: idx < 3 ? '1px solid var(--clr-border)' : 'none',
                        transition: 'background-color 0.1s'
                      }}
                      onClick={() => { setFilter(status); setIsFilterOpen(false); }}
                      onMouseEnter={(e) => { if(filter !== status) e.target.style.backgroundColor = 'var(--clr-primary-bg)'; }}
                      onMouseLeave={(e) => { if(filter !== status) e.target.style.backgroundColor = 'transparent'; }}
                    >
                      {status === 'All' ? 'All Statuses' : status}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {viewMode === 'list' ? (
          <table className="invoices-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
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
                  <tr key={item.id} className={selectedProductIds.includes(item.id) ? "selected-row" : ""}>
                    <td onClick={(e) => toggleSelectProduct(e, item.id)} style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedProductIds.includes(item.id)}
                        onChange={() => { }}
                      />
                    </td>
                    <td className="invoices-table__id">{item.id}</td>
                    <td className="invoices-table__customer">{item.name}</td>
                    <td className="invoices-table__amount" style={{ fontWeight: 400 }}>{item.category}</td>
                    <td className="invoices-table__amount">{item.stock} units</td>
                    <td className="invoices-table__amount">₹{item.price.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`status-badge status-badge--${item.status.toLowerCase().replace(/ /g, '-')}`}>
                        <span className="status-badge__dot" />
                        {item.status}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center', height: '100%', minHeight: '60px' }}>
                      <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => { setViewProductTab("details"); setViewingProduct(item); }}>View</button>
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
                <div key={item.id} className={`product-card ${selectedProductIds.includes(item.id) ? 'selected' : ''}`} onClick={(e) => {
                  if (selectedProductIds.length > 0) {
                    toggleSelectProduct(e, item.id);
                  } else {
                    setViewProductTab("details"); setViewingProduct(item);
                  }
                }} style={{ cursor: 'pointer' }}>
                  <div className="product-card__image" style={{ backgroundImage: `url(${item.image})` }}>
                    <div className="product-card__checkbox" onClick={(e) => toggleSelectProduct(e, item.id)}>
                      <input type="checkbox" checked={selectedProductIds.includes(item.id)} onChange={() => { }} />
                    </div>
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

                    <div style={{ marginTop: '16px' }}>
                      <label className="modal-field-label">Description / Notes</label>
                      <textarea className="inventory-search__input" style={{ padding: '12px', minHeight: '100px', resize: 'vertical' }} placeholder="Add product description..." />
                    </div>
                  </div>

                  <div className="modal-split-column">
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">SKU</label>
                        <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px', background: 'var(--clr-border-light)', color: 'var(--clr-text-muted)', cursor: 'not-allowed' }} value={editingProduct?.id || `PRD-${totalProducts + 201}`} readOnly />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Barcode</label>
                        <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Scan barcode" defaultValue={editingProduct?.barcode || ""} />
                      </div>
                    </div>

                    <div style={{ marginTop: '16px', position: 'relative', zIndex: 99 }}>
                      <label className="modal-field-label">Category</label>
                      <div className="inventory-filter" ref={addCategoryRef} style={{ position: 'relative' }}>
                        <div 
                          className="inventory-filter__select" 
                          style={{ 
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                            cursor: 'pointer', padding: '0 12px', 
                            height: '36px', border: '1px solid var(--clr-border)', 
                            borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                            width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                          }}
                          onClick={() => setAddCategoryOpen(!addCategoryOpen)}
                        >
                          <span>{selectedAddCategory}</span>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: addCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        </div>

                        {addCategoryOpen && (
                          <div 
                            style={{ 
                              position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: '100%', 
                              backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)', 
                              borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                              zIndex: 100, overflowY: 'auto', overflowX: 'hidden', maxHeight: '180px' 
                            }}
                          >
                            {['Furniture', 'Electronics', 'Accessories', 'Audio', 'Displays', 'Components', 'Wearables'].map((cat, idx) => (
                              <div 
                                key={cat}
                                style={{ 
                                  padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                  backgroundColor: selectedAddCategory === cat ? 'var(--clr-primary-bg)' : 'transparent', 
                                  color: selectedAddCategory === cat ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                  fontWeight: selectedAddCategory === cat ? 600 : 400,
                                  borderBottom: idx < 6 ? '1px solid var(--clr-border)' : 'none',
                                  transition: 'background-color 0.1s'
                                }}
                                onClick={() => { setSelectedAddCategory(cat); setAddCategoryOpen(false); }}
                                onMouseEnter={(e) => { if(selectedAddCategory !== cat) e.target.style.backgroundColor = 'var(--clr-primary-bg)'; }}
                                onMouseLeave={(e) => { if(selectedAddCategory !== cat) e.target.style.backgroundColor = 'transparent'; }}
                              >
                                {cat}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Selling Price (₹)</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.price || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Cost Price (₹)</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.costPrice || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Discount (%)</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.discount || ""} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <label className="modal-field-label">Initial Stock</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.stock || ""} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <label className="modal-field-label">Low Stock Alert</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="10" defaultValue={editingProduct?.lowStockThreshold || ""} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <label className="modal-field-label">Tax / GST (%)</label>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. 18" defaultValue={editingProduct?.tax || ""} />
                      </div>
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

                    <div style={{ marginTop: '16px' }}>
                      <label className="modal-field-label">Warehouse Location</label>
                      <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. Aisle 4, Shelf B" defaultValue={editingProduct?.location || ""} />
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
                      {customFields.length < 5 && (
                        <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => setCustomFields([...customFields, { key: '', value: '' }])}>
                          + Add Field
                        </button>
                      )}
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
                      onChange={() => setExportColumns(prev => ({ ...prev, [key]: !prev[key] }))}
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

            <div className="modal-tabs" style={{ padding: '0 24px', borderBottom: '1px solid var(--clr-border-light)' }}>
              <button
                className={`modal-tab-btn ${viewProductTab === 'details' ? 'active' : ''}`}
                onClick={() => setViewProductTab('details')}
              >
                Information
              </button>
              <button
                className={`modal-tab-btn ${viewProductTab === 'history' ? 'active' : ''}`}
                onClick={() => setViewProductTab('history')}
              >
                <IconClock size={14} style={{ marginRight: '6px', verticalAlign: 'text-bottom' }} /> Activity & History
              </button>
            </div>

            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              {viewProductTab === 'details' ? (
                <>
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

                  <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Selling Price</div>
                      <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--clr-text)' }}>₹{viewingProduct.price?.toLocaleString('en-IN') || "0"}</div>
                      {viewingProduct.discount > 0 && (
                        <div style={{ fontSize: '11px', color: 'var(--clr-accent)', marginTop: '4px', fontWeight: 500 }}>
                          {viewingProduct.discount}% Discount
                        </div>
                      )}
                    </div>
                    <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Cost Price / Margin</div>
                      <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--clr-text)' }}>₹{viewingProduct.costPrice?.toLocaleString('en-IN') || "0"}</div>
                      <div style={{ fontSize: '11px', color: 'var(--clr-primary)', marginTop: '4px', fontWeight: 500 }}>
                        {viewingProduct.price && viewingProduct.costPrice ? `Profit: ₹${(viewingProduct.price - viewingProduct.costPrice).toLocaleString('en-IN')} (${(((viewingProduct.price - viewingProduct.costPrice) / viewingProduct.price) * 100).toFixed(1)}%)` : ''}
                      </div>
                    </div>
                    <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Current Stock</div>
                      <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--clr-text)' }}>{viewingProduct.stock}</div>
                      <div style={{ fontSize: '11px', color: 'var(--clr-text-muted)', marginTop: '4px' }}>Reorder at {viewingProduct.lowStockThreshold || 10}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '32px' }}>
                    <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)', borderBottom: '1px solid var(--clr-border)', paddingBottom: '8px' }}>Tracking & Location</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '14px' }}>
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>Location:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.location || 'N/A'}</span></div>
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>Barcode:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.barcode || 'N/A'}</span></div>
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>Batch No:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.batchNo || 'N/A'}</span></div>
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>Expiry Date:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.expiryDate || 'N/A'}</span></div>
                    </div>
                  </div>

                  {viewingProduct.description && (
                    <div style={{ marginTop: '32px' }}>
                      <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--clr-text)', borderBottom: '1px solid var(--clr-border)', paddingBottom: '8px' }}>Description</h4>
                      <div style={{ fontSize: '14px', color: 'var(--clr-text)', lineHeight: '1.6' }}>{viewingProduct.description}</div>
                    </div>
                  )}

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
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {viewingProduct.customFields.map((field, index) => (
                          <div key={index} style={{ background: 'var(--clr-surface-hover)', padding: '6px 12px', borderRadius: '4px', fontSize: '12px' }}>
                            <span style={{ color: 'var(--clr-text-muted)' }}>{field.key}:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{field.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="product-history-timeline">
                  {viewingProduct.history && viewingProduct.history.length > 0 ? (
                    <div className="timeline" style={{ position: 'relative', paddingLeft: '20px', borderLeft: '2px solid var(--clr-border-light)' }}>
                      {viewingProduct.history.map((event, idx) => (
                        <div key={idx} className="timeline-item" style={{ position: 'relative', marginBottom: '24px' }}>
                          <div className="timeline-dot" style={{ position: 'absolute', left: '-25px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: event.qty > 0 ? 'var(--clr-success)' : (event.qty < 0 ? 'var(--clr-danger)' : 'var(--clr-primary)') }}></div>
                          <div className="timeline-date" style={{ fontSize: '11px', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>{event.date}</div>
                          <div className="timeline-content" style={{ background: 'var(--clr-surface-hover)', padding: '12px', borderRadius: '8px', border: '1px solid var(--clr-border-light)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--clr-text)' }}>{event.action}</div>
                              <div style={{ fontSize: '14px', fontWeight: 600, color: event.qty > 0 ? 'var(--clr-success)' : (event.qty < 0 ? 'var(--clr-danger)' : 'var(--clr-text)') }}>
                                {event.qty > 0 ? '+' : ''}{event.qty}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state" style={{ padding: '40px 0' }}>
                      <div className="empty-state__icon"><IconClock size={24} /></div>
                      <div className="empty-state__title">No Activity Found</div>
                      <div className="empty-state__desc">There is no recorded movement history for this product.</div>
                    </div>
                  )}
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


      {/* Print Barcode Labels Modal */}
      {isPrintModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPrintModalOpen(false)}>
          <div className="modal-container modal-container--lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Print Barcode Labels</h3>
              <button className="modal-close" onClick={() => setIsPrintModalOpen(false)}>
                <IconX size={20} />
              </button>
            </div>
            <div className="modal-body print-labels-preview">
              <div className="print-labels-grid">
                {filteredData.filter(p => selectedProductIds.includes(p.id)).map(product => (
                  <div key={product.id} className="print-label-item">
                    <div className="print-label-name">{product.name}</div>
                    <div className="print-label-sku">{product.id}</div>
                    <div className="print-label-price">₹{product.price.toLocaleString('en-IN')}</div>
                    <div className="print-label-barcode">
                      <svg width="120" height="40" viewBox="0 0 120 40">
                        <rect width="100%" height="100%" fill="white" />
                        <rect x="10" y="5" width="2" height="30" fill="black" />
                        <rect x="14" y="5" width="4" height="30" fill="black" />
                        <rect x="22" y="5" width="2" height="30" fill="black" />
                        <rect x="28" y="5" width="6" height="30" fill="black" />
                        <rect x="36" y="5" width="2" height="30" fill="black" />
                        <rect x="42" y="5" width="4" height="30" fill="black" />
                        <rect x="50" y="5" width="2" height="30" fill="black" />
                        <rect x="54" y="5" width="8" height="30" fill="black" />
                        <rect x="66" y="5" width="2" height="30" fill="black" />
                        <rect x="70" y="5" width="4" height="30" fill="black" />
                        <rect x="76" y="5" width="2" height="30" fill="black" />
                        <rect x="80" y="5" width="6" height="30" fill="black" />
                        <rect x="90" y="5" width="2" height="30" fill="black" />
                        <rect x="94" y="5" width="4" height="30" fill="black" />
                        <rect x="100" y="5" width="2" height="30" fill="black" />
                        <rect x="106" y="5" width="4" height="30" fill="black" />
                      </svg>
                    </div>
                    <div className="print-label-code">{product.barcode || "8901234567890"}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
              <span style={{ fontSize: '14px', color: 'var(--clr-text-muted)' }}>{selectedProductIds.length} labels generated</span>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-outline" onClick={() => setIsPrintModalOpen(false)}>Cancel</button>
                <button className="btn-primary-solid" onClick={() => {
                  window.print();
                }}>
                  <IconPrinter size={16} /> Print Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Edit Modal */}
      {isBulkEditModalOpen && (
        <div className="kpi-modal-overlay" onClick={() => setIsBulkEditModalOpen(false)}>
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px' }}>
            <div className="kpi-modal__header">
              <div className="kpi-modal__title-group">
                <h3>Bulk Edit Products</h3>
                <p>Update common fields for {selectedProductIds.length} selected items.</p>
              </div>
              <button className="kpi-modal__close" onClick={() => setIsBulkEditModalOpen(false)}>
                <IconX size={20} />
              </button>
            </div>

            <div style={{ padding: '24px' }}>
              <div style={{ background: 'var(--clr-surface-hover)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--clr-border)', marginBottom: '24px' }}>
                <p style={{ fontSize: '13px', color: 'var(--clr-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                  Leave a field blank if you do not want to change its value for the selected products.
                </p>
              </div>

              <div className="modal-split-layout" style={{ padding: 0 }}>
                <div className="modal-split-column">
                  <div style={{ position: 'relative', zIndex: 99 }}>
                    <label className="modal-field-label">Category</label>
                    <div className="inventory-filter" ref={bulkCategoryRef} style={{ position: 'relative' }}>
                      <div 
                        className="inventory-filter__select" 
                        style={{ 
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                          cursor: 'pointer', padding: '0 12px', 
                          height: '36px', border: '1px solid var(--clr-border)', 
                          borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                          width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                        }}
                        onClick={() => setBulkCategoryOpen(!bulkCategoryOpen)}
                      >
                        <span>{selectedBulkCategory}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: bulkCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>

                      {bulkCategoryOpen && (
                        <div 
                          style={{ 
                            position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: '100%', 
                            backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)', 
                            borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                            zIndex: 100, overflowY: 'auto', overflowX: 'hidden', maxHeight: '180px' 
                          }}
                        >
                          {['-- No Change --', 'Furniture', 'Electronics', 'Accessories', 'Audio', 'Displays', 'Components', 'Wearables'].map((cat, idx) => (
                            <div 
                              key={cat}
                              style={{ 
                                padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                backgroundColor: selectedBulkCategory === cat ? 'var(--clr-primary-bg)' : 'transparent', 
                                color: selectedBulkCategory === cat ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                fontWeight: selectedBulkCategory === cat ? 600 : 400,
                                borderBottom: idx < 7 ? '1px solid var(--clr-border)' : 'none',
                                transition: 'background-color 0.1s'
                              }}
                              onClick={() => { setSelectedBulkCategory(cat); setBulkCategoryOpen(false); }}
                              onMouseEnter={(e) => { if(selectedBulkCategory !== cat) e.target.style.backgroundColor = 'var(--clr-primary-bg)'; }}
                              onMouseLeave={(e) => { if(selectedBulkCategory !== cat) e.target.style.backgroundColor = 'transparent'; }}
                            >
                              {cat}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Selling Price (₹)</label>
                      <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Leave blank for no change" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Cost Price (₹)</label>
                      <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Leave blank for no change" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Discount (%)</label>
                      <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Leave blank for no change" />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Initial Stock</label>
                      <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Leave blank for no change" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Low Stock Alert At</label>
                      <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="Leave blank for no change" />
                    </div>
                  </div>
                </div>

                <div className="modal-split-column">
                  <div>
                    <label className="modal-field-label">Warehouse Location</label>
                    <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. Aisle 4, Shelf B (Leave blank for no change)" />
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <label className="modal-field-label">Supplier Name</label>
                    <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. ABC Supplies Ltd. (Leave blank for no change)" />
                  </div>

                  <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Supplier Contact</label>
                      <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. +91 98765 43210 (Leave blank)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="modal-field-label">Supplier Email</label>
                      <input type="email" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. contact@supplier.com (Leave blank)" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="kpi-modal__footer" style={{ borderTop: '1px solid var(--clr-border)', padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setIsBulkEditModalOpen(false)}>Cancel</button>
              <button className="btn-primary-solid" onClick={() => {
                // Bulk edit save logic would go here
                setIsBulkEditModalOpen(false);
                setSelectedProductIds([]); // Clear selection after editing
              }}>
                Apply Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
