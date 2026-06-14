import React, { useState, useEffect, useRef } from 'react';
import './inventory.css';
import useInventoryStore from '../../stores/useInventoryStore';

import {
  IconSearch, IconPlus, IconFilter, IconBox, IconAlertTriangle,
  IconX, IconList, IconGrid, IconUpload, IconDownload, IconImage,
  IconTrash, IconPrinter, IconTag, IconClock, IconCheckSquare,
  IconSquare, IconEdit, IconBarcode
} from '../../components/ui/Icons';

const generateHistory = (stock) => [
  ...(stock > 0 ? [{ date: '2026-05-01', action: 'Stock added', qty: stock }] : []),
  { date: '2026-05-15', action: stock > 10 ? 'Bulk order received' : 'Final stock sold', qty: stock > 0 ? -Math.floor(stock / 2) : 0 },
  { date: '2026-06-01', action: stock > 0 ? 'Inventory count adjustment' : 'Restock pending', qty: 0 },
];

const initialInventory = [
  { id: "PRD-201", name: "Wireless Mouse", category: "Electronics", stock: 14, price: 1200, costPrice: 800, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 15, barcode: "8901234567890", location: "Aisle 4, Shelf B", status: "Low Stock", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80", description: "Ergonomic wireless mouse with 2.4GHz USB receiver. Features 3 adjustable DPI levels and up to 18 months of battery life.", history: [], tax: 18, hsnCode: "8471" },
  { id: "PRD-202", name: "Mechanical Keyboard", category: "Electronics", stock: 45, price: 4500, costPrice: 2800, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 10, barcode: "8901234567891", location: "Aisle 4, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80", description: "RGB backlit mechanical gaming keyboard with tactile blue switches. Aluminum frame construction for maximum durability.", history: generateHistory(45), tax: 18, hsnCode: "8471" },
  { id: "PRD-203", name: "27-inch Monitor", category: "Displays", stock: 8, price: 18000, costPrice: 12500, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 10, barcode: "8901234567892", location: "Aisle 1, Shelf A", status: "Low Stock", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80", history: generateHistory(8), tax: 28, hsnCode: "8528" },
  { id: "PRD-204", name: "USB-C Hub", category: "Accessories", stock: 0, price: 2100, costPrice: 900, supplierName: "Office Depot", supplierPhone: "+91 98765 43212", supplierEmail: "contact@officedepot.com", lowStockThreshold: 20, barcode: "8901234567893", location: "Aisle 5, Shelf A", status: "Out of Stock", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80", history: generateHistory(0), tax: 18, hsnCode: "8544" },
  { id: "PRD-205", name: "Laptop Stand", category: "Accessories", stock: 120, price: 1500, costPrice: 650, supplierName: "Office Depot", supplierPhone: "+91 98765 43212", supplierEmail: "contact@officedepot.com", lowStockThreshold: 30, barcode: "8901234567894", location: "Aisle 5, Shelf B", status: "In Stock", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c3f3f?w=400&q=80", history: generateHistory(120), tax: 18, hsnCode: "7616" },
  { id: "PRD-206", name: "Noise Cancelling Headphones", category: "Audio", stock: 32, price: 8500, costPrice: 5000, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 15, barcode: "8901234567895", location: "Aisle 2, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", history: generateHistory(32), tax: 18, hsnCode: "8518" },
  { id: "PRD-207", name: "Webcam 1080p", category: "Electronics", stock: 3, price: 3200, costPrice: 1500, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 10, barcode: "8901234567896", location: "Aisle 4, Shelf A", status: "Low Stock", image: "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=400&q=80", history: generateHistory(3), tax: 18, hsnCode: "8525" },
  { id: "PRD-208", name: "Ergonomic Office Chair", category: "Furniture", stock: 12, price: 15500, costPrice: 9000, supplierName: "Office Depot", supplierPhone: "+91 98765 43212", supplierEmail: "contact@officedepot.com", lowStockThreshold: 5, barcode: "8901234567897", location: "Warehouse B", status: "In Stock", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&q=80", history: generateHistory(12), tax: 18, hsnCode: "9403" },
  { id: "PRD-209", name: "Bluetooth Speaker", category: "Audio", stock: 0, price: 4200, costPrice: 2000, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 10, barcode: "8901234567898", location: "Aisle 2, Shelf B", status: "Out of Stock", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", history: generateHistory(0), tax: 18, hsnCode: "8518" },
  { id: "PRD-210", name: "1TB NVMe SSD", category: "Components", stock: 55, price: 6800, costPrice: 4200, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 20, barcode: "8901234567899", location: "Aisle 3, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80", history: generateHistory(55), tax: 18, hsnCode: "8523" },
  { id: "PRD-211", name: "Gaming Mouse Pad", category: "Accessories", stock: 85, price: 900, costPrice: 350, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 20, barcode: "8901234567900", location: "Aisle 5, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80", history: generateHistory(85), tax: 18, hsnCode: "4016" },
  { id: "PRD-212", name: "Dual Monitor Arm", category: "Accessories", stock: 5, price: 5400, costPrice: 3200, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 10, barcode: "8901234567901", location: "Aisle 1, Shelf B", status: "Low Stock", image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=400&q=80", history: generateHistory(5), tax: 18, hsnCode: "7616" },
  { id: "PRD-213", name: "Smart Watch", category: "Wearables", stock: 22, price: 12500, costPrice: 7000, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 10, barcode: "8901234567902", location: "Aisle 6, Shelf A", status: "In Stock", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80", history: generateHistory(22), tax: 18, hsnCode: "8517" },
  { id: "PRD-214", name: "Wireless Earbuds", category: "Audio", stock: 65, price: 3800, costPrice: 1500, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 20, barcode: "8901234567903", location: "Aisle 2, Shelf C", status: "In Stock", image: "https://images.unsplash.com/photo-1572569438065-1c3905fec238?w=400&q=80", history: generateHistory(65), tax: 18, hsnCode: "8518" },
  { id: "PRD-215", name: "HD Projector", category: "Displays", stock: 2, price: 24000, costPrice: 15000, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 5, barcode: "8901234567904", location: "Aisle 1, Shelf C", status: "Low Stock", image: "https://images.unsplash.com/photo-1535016120720-40c746a47ea6?w=400&q=80", history: generateHistory(2), tax: 28, hsnCode: "8528" },
  { id: "PRD-216", name: "Power Bank 20000mAh", category: "Accessories", stock: 0, price: 1800, costPrice: 800, supplierName: "Tech Solutions", supplierPhone: "+91 98765 43210", supplierEmail: "contact@techsolutions.com", lowStockThreshold: 15, barcode: "8901234567905", location: "Aisle 5, Shelf D", status: "Out of Stock", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80", history: generateHistory(0), tax: 18, hsnCode: "8507" },
  { id: "PRD-217", name: "Graphics Tablet", category: "Electronics", stock: 18, price: 9500, costPrice: 6000, supplierName: "Global Traders", supplierPhone: "+91 98765 43211", supplierEmail: "contact@globaltraders.com", lowStockThreshold: 10, barcode: "8901234567906", location: "Aisle 4, Shelf D", status: "In Stock", image: "https://images.unsplash.com/photo-1560428586-44485ce0353c?w=400&q=80", history: generateHistory(18), tax: 18, hsnCode: "8471" },
];

export default function Inventory({ simulateNewUser, onCreatePurchaseBill }) {
  const storeItems = useInventoryStore(s => s.items);
  const addProduct = useInventoryStore(s => s.addProduct);
  const updateProduct = useInventoryStore(s => s.updateProduct);
  const deleteProduct = useInventoryStore(s => s.deleteProduct);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const scanBuffer = useRef("");
  const scanTimeout = useRef(null);

  useEffect(() => {
    if (!isScanning) return;

    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'Enter') {
        if (scanBuffer.current.trim()) {
          setSearchQuery(scanBuffer.current.trim());
          scanBuffer.current = "";
        }
      } else if (e.key.length === 1) {
        scanBuffer.current += e.key;
        if (scanTimeout.current) clearTimeout(scanTimeout.current);
        scanTimeout.current = setTimeout(() => {
          scanBuffer.current = "";
        }, 150);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (scanTimeout.current) clearTimeout(scanTimeout.current);
    };
  }, [isScanning]);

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
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const filterPanelRef = useRef(null);
  
  const [isSortPanelOpen, setIsSortPanelOpen] = useState(false);
  const sortPanelRef = useRef(null);
  
  const [filters, setFilters] = useState({
    categories: [],
    statuses: [],
    priceMin: '',
    priceMax: '',
    stockMin: '',
    stockMax: ''
  });

  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });

  const getActiveFilterCount = () => {
    let count = filters.categories.length + filters.statuses.length;
    if (filters.priceMin !== '') count++;
    if (filters.priceMax !== '') count++;
    if (filters.stockMin !== '') count++;
    if (filters.stockMax !== '') count++;
    return count;
  };

  const toggleFilterArray = (field, value) => {
    setFilters(prev => {
      const array = prev[field];
      if (array.includes(value)) {
        return { ...prev, [field]: array.filter(item => item !== value) };
      } else {
        return { ...prev, [field]: [...array, value] };
      }
    });
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({ categories: [], statuses: [], priceMin: '', priceMax: '', stockMin: '', stockMax: '' });
  };

  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [selectedAddCategory, setSelectedAddCategory] = useState("Furniture");
  const addCategoryRef = useRef(null);

  const [bulkCategoryOpen, setBulkCategoryOpen] = useState(false);
  const [selectedBulkCategory, setSelectedBulkCategory] = useState("-- No Change --");
  const bulkCategoryRef = useRef(null);

  const [barcodeValue, setBarcodeValue] = useState("");
  const [discountType, setDiscountType] = useState("%"); // % or ₹
  const [bulkDiscountType, setBulkDiscountType] = useState("%"); // % or ₹
  const [taxOpen, setTaxOpen] = useState(false);
  const [selectedTax, setSelectedTax] = useState("GST 18%");
  const taxRef = useRef(null);

  const [unitOpen, setUnitOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState("Pcs");
  const unitRef = useRef(null);

  useEffect(() => {
    if (editingProduct) {
      setSelectedAddCategory(editingProduct.category || "Furniture");
      setBarcodeValue(editingProduct.barcode || "");
      setSelectedTax(editingProduct.tax ? `GST ${editingProduct.tax}%` : "GST 18%");
      setSelectedUnit(editingProduct.unit || "Pcs");
    } else {
      setSelectedAddCategory("Furniture");
      setBarcodeValue("");
      setSelectedTax("GST 18%");
      setSelectedUnit("Pcs");
    }
  }, [editingProduct]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterPanelRef.current && !filterPanelRef.current.contains(event.target)) {
        setIsFilterPanelOpen(false);
      }
      if (sortPanelRef.current && !sortPanelRef.current.contains(event.target)) {
        setIsSortPanelOpen(false);
      }
      if (addCategoryRef.current && !addCategoryRef.current.contains(event.target)) {
        setAddCategoryOpen(false);
      }
      if (bulkCategoryRef.current && !bulkCategoryRef.current.contains(event.target)) {
        setBulkCategoryOpen(false);
      }
      if (taxRef.current && !taxRef.current.contains(event.target)) {
        setTaxOpen(false);
      }
      if (unitRef.current && !unitRef.current.contains(event.target)) {
        setUnitOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const inventoryData = storeItems.length > 0 ? storeItems : (simulateNewUser ? [] : initialInventory);

  const filteredData = [...inventoryData].filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase()) || (item.barcode && item.barcode.includes(searchQuery));
    const matchesCategory = filters.categories.length === 0 || filters.categories.includes(item.category);
    const matchesStatus = filters.statuses.length === 0 || filters.statuses.includes(item.status);
    const matchesPriceMin = filters.priceMin === '' || item.price >= parseFloat(filters.priceMin);
    const matchesPriceMax = filters.priceMax === '' || item.price <= parseFloat(filters.priceMax);
    const matchesStockMin = filters.stockMin === '' || item.stock >= parseInt(filters.stockMin);
    const matchesStockMax = filters.stockMax === '' || item.stock <= parseInt(filters.stockMax);
    
    return matchesSearch && matchesCategory && matchesStatus && matchesPriceMin && matchesPriceMax && matchesStockMin && matchesStockMax;
  }).sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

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
      <div className="invoices-card" style={{ minHeight: '550px' }}>
        <div className="invoices-card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ minWidth: 'max-content' }}>
            <div className="invoices-card__title">Product Catalog</div>
            <div className="invoices-card__subtitle">Manage your inventory items</div>
          </div>

          <div className="inventory-toolbar__left" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'flex-end' }}>

            <button
              onClick={() => setIsScanning(!isScanning)}
              className={`btn-outline ${isScanning ? 'active' : ''}`}
              style={{ 
                padding: '6px 16px', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', 
                gap: '8px', height: '36px', backgroundColor: isScanning ? 'var(--clr-primary-bg)' : 'var(--clr-surface)',
                color: isScanning ? 'var(--clr-primary)' : 'var(--clr-text)',
                borderColor: isScanning ? 'var(--clr-primary)' : 'var(--clr-border)',
                transition: 'all 0.2s'
              }}
              title="When active, you can use a hardware barcode scanner anywhere on the screen"
            >
              <IconBarcode size={16} />
              {isScanning ? 'Scanner Active' : 'Enable Scanner'}
            </button>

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
                placeholder="Search by SKU, Name, or Barcode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="inventory-search__input"
              />
            </div>
            
            <div className="inventory-sort-panel" ref={sortPanelRef} style={{ position: 'relative' }}>
              <button 
                className={`btn-outline ${isSortPanelOpen ? 'active' : ''}`} 
                style={{ 
                  padding: '6px 16px', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', 
                  gap: '8px', height: '36px', backgroundColor: isSortPanelOpen ? 'var(--clr-primary-bg)' : 'var(--clr-surface)',
                  color: isSortPanelOpen ? 'var(--clr-primary)' : 'var(--clr-text)',
                  borderColor: isSortPanelOpen ? 'var(--clr-primary)' : 'var(--clr-border)',
                  transition: 'all 0.2s'
                }}
                onClick={() => setIsSortPanelOpen(!isSortPanelOpen)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l4-4l4 4m-4-4v14"/><path d="M21 15l-4 4l-4-4m4 4V5"/></svg>
                Sort: {sortConfig.key ? `${sortConfig.key === 'name' ? 'Name' : sortConfig.key === 'price' ? 'Price' : 'Stock'} ${sortConfig.direction === 'asc' ? '↑' : '↓'}` : 'Default'}
              </button>

              {isSortPanelOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '220px',
                  backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)',
                  borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  zIndex: 100, overflow: 'hidden', display: 'flex', flexDirection: 'column',
                  padding: '8px 0'
                }}>
                  {[
                    { key: '', dir: 'asc', label: 'Default' },
                    { key: 'name', dir: 'asc', label: 'Name (A-Z)' },
                    { key: 'name', dir: 'desc', label: 'Name (Z-A)' },
                    { key: 'price', dir: 'asc', label: 'Price (Low to High)' },
                    { key: 'price', dir: 'desc', label: 'Price (High to Low)' },
                    { key: 'stock', dir: 'asc', label: 'Stock (Low to High)' },
                    { key: 'stock', dir: 'desc', label: 'Stock (High to Low)' }
                  ].map((option, idx) => {
                    const isActive = sortConfig.key === option.key && (option.key === '' || sortConfig.direction === option.dir);
                    return (
                      <div 
                        key={idx}
                        onClick={() => {
                          setSortConfig({ key: option.key, direction: option.dir });
                          setIsSortPanelOpen(false);
                        }}
                        style={{ 
                          padding: '10px 16px', fontSize: '13px', cursor: 'pointer',
                          backgroundColor: isActive ? 'var(--clr-primary-bg)' : 'transparent',
                          color: isActive ? 'var(--clr-primary)' : 'var(--clr-text)',
                          fontWeight: isActive ? 600 : 400,
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          transition: 'background-color 0.1s'
                        }}
                        onMouseEnter={(e) => { if(!isActive) e.target.style.backgroundColor = 'var(--clr-surface-hover)'; }}
                        onMouseLeave={(e) => { if(!isActive) e.target.style.backgroundColor = 'transparent'; }}
                      >
                        {option.label}
                        {isActive && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5l10 -10"/></svg>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="inventory-filter-panel" ref={filterPanelRef} style={{ position: 'relative' }}>
              <button 
                className={`btn-outline ${isFilterPanelOpen || getActiveFilterCount() > 0 ? 'active' : ''}`} 
                style={{ 
                  padding: '6px 16px', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', 
                  gap: '8px', height: '36px', backgroundColor: (isFilterPanelOpen || getActiveFilterCount() > 0) ? 'var(--clr-primary-bg)' : 'var(--clr-surface)',
                  color: (isFilterPanelOpen || getActiveFilterCount() > 0) ? 'var(--clr-primary)' : 'var(--clr-text)',
                  borderColor: (isFilterPanelOpen || getActiveFilterCount() > 0) ? 'var(--clr-primary)' : 'var(--clr-border)',
                  transition: 'all 0.2s'
                }}
                onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              >
                <IconFilter size={16} /> 
                Filters 
                {getActiveFilterCount() > 0 && <span style={{ background: 'var(--clr-primary)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', marginLeft: '4px' }}>{getActiveFilterCount()}</span>}
              </button>

              {isFilterPanelOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '320px',
                  backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)',
                  borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  zIndex: 100, overflow: 'hidden', display: 'flex', flexDirection: 'column'
                }}>
                  <div style={{ padding: '16px', borderBottom: '1px solid var(--clr-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Filter Criteria</h4>
                    {getActiveFilterCount() > 0 && (
                      <button className="btn-link" style={{ fontSize: '12px', padding: 0, color: 'var(--clr-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }} onClick={clearFilters}>Clear All</button>
                    )}
                  </div>
                  
                  <div style={{ padding: '16px', maxHeight: '400px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Status */}
                    <div>
                      <label className="modal-field-label">Status</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                        {['In Stock', 'Low Stock', 'Out of Stock'].map(status => (
                          <div 
                            key={status}
                            onClick={() => toggleFilterArray('statuses', status)}
                            style={{ 
                              padding: '6px 12px', fontSize: '12px', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                              border: `1px solid ${filters.statuses.includes(status) ? 'var(--clr-primary)' : 'var(--clr-border)'}`,
                              backgroundColor: filters.statuses.includes(status) ? 'var(--clr-primary-bg)' : 'transparent',
                              color: filters.statuses.includes(status) ? 'var(--clr-primary)' : 'var(--clr-text)',
                              fontWeight: filters.statuses.includes(status) ? 600 : 400,
                              transition: 'all 0.1s'
                            }}
                          >
                            {status}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="modal-field-label">Category</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                        {Array.from(new Set(inventoryData.map(item => item.category))).map(cat => (
                          <div 
                            key={cat}
                            onClick={() => toggleFilterArray('categories', cat)}
                            style={{ 
                              padding: '6px 12px', fontSize: '12px', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                              border: `1px solid ${filters.categories.includes(cat) ? 'var(--clr-primary)' : 'var(--clr-border)'}`,
                              backgroundColor: filters.categories.includes(cat) ? 'var(--clr-primary-bg)' : 'transparent',
                              color: filters.categories.includes(cat) ? 'var(--clr-primary)' : 'var(--clr-text)',
                              fontWeight: filters.categories.includes(cat) ? 600 : 400,
                              transition: 'all 0.1s'
                            }}
                          >
                            {cat}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price Range */}
                    <div>
                      <label className="modal-field-label">Price Range (₹)</label>
                      <div style={{ display: 'flex', gap: '12px', marginTop: '8px', alignItems: 'center' }}>
                        <input type="number" className="inventory-search__input" style={{ width: '100%', paddingLeft: '12px', fontSize: '13px' }} placeholder="Min" value={filters.priceMin} onChange={e => handleFilterChange('priceMin', e.target.value)} />
                        <span style={{ color: 'var(--clr-text-muted)' }}>-</span>
                        <input type="number" className="inventory-search__input" style={{ width: '100%', paddingLeft: '12px', fontSize: '13px' }} placeholder="Max" value={filters.priceMax} onChange={e => handleFilterChange('priceMax', e.target.value)} />
                      </div>
                    </div>

                    {/* Stock Quantity Range */}
                    <div>
                      <label className="modal-field-label">Stock Quantity</label>
                      <div style={{ display: 'flex', gap: '12px', marginTop: '8px', alignItems: 'center' }}>
                        <input type="number" className="inventory-search__input" style={{ width: '100%', paddingLeft: '12px', fontSize: '13px' }} placeholder="Min" value={filters.stockMin} onChange={e => handleFilterChange('stockMin', e.target.value)} />
                        <span style={{ color: 'var(--clr-text-muted)' }}>-</span>
                        <input type="number" className="inventory-search__input" style={{ width: '100%', paddingLeft: '12px', fontSize: '13px' }} placeholder="Max" value={filters.stockMax} onChange={e => handleFilterChange('stockMax', e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {selectedProductIds.length > 0 && (
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px 24px', backgroundColor: 'var(--clr-primary-bg)', borderBottom: '1px solid var(--clr-border-light)' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--clr-primary)' }}>{selectedProductIds.length} items selected</span>
            <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--clr-primary-light)', margin: '0 4px' }} />
            
            {selectedProductIds.length < filteredData.length && (
              <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={toggleSelectAll}>
                Select All
              </button>
            )}
            <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => setSelectedProductIds([])}>
              Unselect
            </button>
            
            <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => window.print()}>
              <IconPrinter size={14} style={{ marginRight: '4px' }} /> Print
            </button>
            <button className="btn-primary-solid" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', fontWeight: 600 }} onClick={() => {
              if (onCreatePurchaseBill) {
                const selectedItems = inventoryData.filter(i => selectedProductIds.includes(i.id));
                onCreatePurchaseBill(selectedItems);
              }
            }}>
              <IconBox size={14} style={{ marginRight: '4px' }} /> Create Purchase Bill
            </button>
            {selectedProductIds.length === 1 && (
              <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => {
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
              <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', borderColor: 'var(--clr-primary-light)', color: 'var(--clr-primary)', fontWeight: 600 }} onClick={() => setIsBulkEditModalOpen(true)}>
                <IconEdit size={14} style={{ marginRight: '4px' }} /> Bulk Edit
              </button>
            )}
            <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px', borderRadius: 'var(--radius-full)', background: 'white', color: 'var(--clr-danger)', borderColor: 'rgba(239, 68, 68, 0.3)', fontWeight: 600 }} onClick={async () => {
              for (const id of selectedProductIds) await deleteProduct(id);
              setSelectedProductIds([]);
            }}>
              <IconTrash size={14} style={{ marginRight: '4px' }} /> Delete
            </button>
          </div>
        )}

        {viewMode === 'list' ? (
          <table className="invoices-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}></th>
                <th onClick={() => handleSort('id')} style={{ cursor: 'pointer', userSelect: 'none' }}>SKU <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'id' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Product Name <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
                <th onClick={() => handleSort('category')} style={{ cursor: 'pointer', userSelect: 'none' }}>Category <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'category' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
                <th onClick={() => handleSort('stock')} style={{ cursor: 'pointer', userSelect: 'none' }}>Stock <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'stock' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
                <th onClick={() => handleSort('price')} style={{ cursor: 'pointer', userSelect: 'none' }}>Price <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'price' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
                <th onClick={() => handleSort('status')} style={{ cursor: 'pointer', userSelect: 'none' }}>Status <span style={{color: 'var(--clr-text-muted)'}}>{sortConfig.key === 'status' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span></th>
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
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '1100px', width: '90%', borderRadius: '20px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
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
                      <input id="inv-name" type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. Ergonomic Chair" defaultValue={editingProduct?.name || ""} />
                    </div>

                    <div style={{ marginTop: '16px' }}>
                      <label className="modal-field-label">Description / Notes</label>
                      <textarea id="inv-desc" className="inventory-search__input" style={{ padding: '12px', minHeight: '100px', resize: 'vertical' }} placeholder="Add product description..." />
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
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" className="inventory-search__input" style={{ paddingLeft: '12px', flex: 1 }} placeholder="Scan barcode" value={barcodeValue} onChange={(e) => setBarcodeValue(e.target.value)} />
                          <button className="btn-outline" style={{ padding: '0 16px', fontSize: '13px', fontWeight: 600, color: 'var(--clr-primary)', borderColor: 'var(--clr-primary)', backgroundColor: 'var(--clr-primary-bg)', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s' }} onClick={() => {
                            const timestamp = new Date().getTime().toString();
                            const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
                            setBarcodeValue((timestamp.slice(-10) + random));
                          }}>
                            <IconTag size={16} /> Generate
                          </button>
                        </div>
                      </div>
                    </div>

                    <div style={{ marginTop: '24px', position: 'relative', zIndex: 99 }}>
                      <label className="modal-field-label">Category</label>
                      <div className="inventory-filter" ref={addCategoryRef} style={{ position: 'relative' }}>
                        <div 
                          className="inventory-filter__select" 
                          style={{ 
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                            cursor: 'text', padding: '0 12px', 
                            height: '36px', border: '1px solid var(--clr-border)', 
                            borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                            width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                          }}
                          onClick={() => setAddCategoryOpen(true)}
                        >
                          <input 
                            type="text" 
                            value={selectedAddCategory} 
                            onChange={(e) => { setSelectedAddCategory(e.target.value); setAddCategoryOpen(true); }}
                            onFocus={() => setAddCategoryOpen(true)}
                            placeholder="Select or type category"
                            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500 }}
                          />
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: addCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }}>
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
                            {['Furniture', 'Electronics', 'Accessories', 'Audio', 'Displays', 'Components', 'Wearables']
                              .filter(cat => cat.toLowerCase().includes(selectedAddCategory.toLowerCase()))
                              .map((cat, idx, arr) => (
                              <div 
                                key={cat}
                                style={{ 
                                  padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                  backgroundColor: selectedAddCategory === cat ? 'var(--clr-primary-bg)' : 'transparent', 
                                  color: selectedAddCategory === cat ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                  fontWeight: selectedAddCategory === cat ? 600 : 400,
                                  borderBottom: idx < arr.length - 1 ? '1px solid var(--clr-border)' : 'none',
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

                    <div style={{ display: 'flex', gap: '24px', marginTop: '24px' }}>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
                        <label className="modal-field-label">HSN/SAC Code</label>
                        <input id="inv-hsn" type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. 8471" defaultValue={editingProduct?.hsnCode || ""} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', position: 'relative', zIndex: 98 }}>
                        <label className="modal-field-label">Tax / GST</label>
                        <div className="inventory-filter" ref={taxRef} style={{ position: 'relative' }}>
                          <div 
                            className="inventory-filter__select" 
                            style={{ 
                              display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                              cursor: 'text', padding: '0 12px', 
                              height: '36px', border: '1px solid var(--clr-border)', 
                              borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                              width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                            }}
                            onClick={() => setTaxOpen(true)}
                          >
                            <input 
                              type="text" 
                              value={selectedTax} 
                              onChange={(e) => { setSelectedTax(e.target.value); setTaxOpen(true); }}
                              onFocus={() => setTaxOpen(true)}
                              placeholder="Select or type tax"
                              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500 }}
                            />
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: taxOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }}>
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </div>

                          {taxOpen && (
                            <div 
                              style={{ 
                                position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: '100%', 
                                backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)', 
                                borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                                zIndex: 100, overflowY: 'auto', overflowX: 'hidden', maxHeight: '180px' 
                              }}
                            >
                              {['Exempt', 'GST 0%', 'GST 3%', 'GST 5%', 'GST 12%', 'GST 18%', 'GST 28%', 'IGST']
                                .filter(tax => tax.toLowerCase().includes(selectedTax.toLowerCase()))
                                .map((tax, idx, arr) => (
                                <div 
                                  key={tax}
                                  style={{ 
                                    padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                    backgroundColor: selectedTax === tax ? 'var(--clr-primary-bg)' : 'transparent', 
                                    color: selectedTax === tax ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                    fontWeight: selectedTax === tax ? 600 : 400,
                                    borderBottom: idx < arr.length - 1 ? '1px solid var(--clr-border)' : 'none',
                                    transition: 'background-color 0.1s'
                                  }}
                                  onClick={() => { setSelectedTax(tax); setTaxOpen(false); }}
                                  onMouseEnter={(e) => { if(selectedTax !== tax) e.target.style.backgroundColor = 'var(--clr-primary-bg)'; }}
                                  onMouseLeave={(e) => { if(selectedTax !== tax) e.target.style.backgroundColor = 'transparent'; }}
                                >
                                  {tax}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', position: 'relative', zIndex: 97 }}>
                        <label className="modal-field-label">Unit</label>
                        <div className="inventory-filter" ref={unitRef} style={{ position: 'relative' }}>
                          <div 
                            className="inventory-filter__select" 
                            style={{ 
                              display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                              cursor: 'text', padding: '0 12px', 
                              height: '36px', border: '1px solid var(--clr-border)', 
                              borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                              width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                            }}
                            onClick={() => setUnitOpen(true)}
                          >
                            <input 
                              type="text" 
                              value={selectedUnit} 
                              onChange={(e) => { setSelectedUnit(e.target.value); setUnitOpen(true); }}
                              onFocus={() => setUnitOpen(true)}
                              placeholder="Select or type unit"
                              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500 }}
                            />
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: unitOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }}>
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </div>

                          {unitOpen && (
                            <div 
                              style={{ 
                                position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: '100%', 
                                backgroundColor: 'var(--clr-surface)', border: '1px solid var(--clr-border)', 
                                borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                                zIndex: 100, overflowY: 'auto', overflowX: 'hidden', maxHeight: '180px' 
                              }}
                            >
                              {['Pcs', 'Kgs', 'Ltrs', 'Box', 'Pack', 'Dozen']
                                .filter(u => u.toLowerCase().includes(selectedUnit.toLowerCase()))
                                .map((u, idx, arr) => (
                                <div 
                                  key={u}
                                  style={{ 
                                    padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                    backgroundColor: selectedUnit === u ? 'var(--clr-primary-bg)' : 'transparent', 
                                    color: selectedUnit === u ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                    fontWeight: selectedUnit === u ? 600 : 400,
                                    borderBottom: idx < arr.length - 1 ? '1px solid var(--clr-border)' : 'none',
                                    transition: 'background-color 0.1s'
                                  }}
                                  onClick={() => { setSelectedUnit(u); setUnitOpen(false); }}
                                  onMouseEnter={(e) => { if(selectedUnit !== u) e.target.style.backgroundColor = 'var(--clr-primary-bg)'; }}
                                  onMouseLeave={(e) => { if(selectedUnit !== u) e.target.style.backgroundColor = 'transparent'; }}
                                >
                                  {u}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '24px', marginTop: '24px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Selling Price (₹)</label>
                        <input id="inv-price" type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.price || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Cost Price (₹)</label>
                        <input id="inv-cost" type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.costPrice || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Discount</label>
                        <div style={{ display: 'flex', border: '1px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                          <input id="inv-discount" type="number" className="inventory-search__input" style={{ paddingLeft: '12px', flex: 1, border: 'none', borderRadius: 0 }} placeholder="0" defaultValue={editingProduct?.discount || ""} />
                          <div style={{ display: 'flex' }}>
                            <button className={`btn-outline ${discountType === '%' ? 'active' : ''}`} style={{ padding: '0 8px', border: 'none', borderLeft: '1px solid var(--clr-border)', borderRadius: 0, backgroundColor: discountType === '%' ? 'var(--clr-primary-bg)' : 'transparent', color: discountType === '%' ? 'var(--clr-primary)' : 'var(--clr-text)' }} onClick={() => setDiscountType('%')}>%</button>
                            <button className={`btn-outline ${discountType === '₹' ? 'active' : ''}`} style={{ padding: '0 8px', border: 'none', borderLeft: '1px solid var(--clr-border)', borderRadius: 0, backgroundColor: discountType === '₹' ? 'var(--clr-primary-bg)' : 'transparent', color: discountType === '₹' ? 'var(--clr-primary)' : 'var(--clr-text)' }} onClick={() => setDiscountType('₹')}>₹</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '24px', marginTop: '24px' }}>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <label className="modal-field-label">Initial Stock</label>
                        <input id="inv-stock" type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="0" defaultValue={editingProduct?.stock || ""} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <label className="modal-field-label">Low Stock Alert</label>
                        <input id="inv-lowstock" type="number" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="10" defaultValue={editingProduct?.lowStockThreshold || ""} />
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
                      <input id="inv-supplier" type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. ABC Supplies Ltd." defaultValue={editingProduct?.supplierName || ""} />
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Supplier Phone</label>
                        <input id="inv-supplier-phone" type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. +91 98765 43210" defaultValue={editingProduct?.supplierPhone || ""} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label className="modal-field-label">Supplier Email</label>
                        <input id="inv-supplier-email" type="email" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. contact@supplier.com" defaultValue={editingProduct?.supplierEmail || ""} />
                      </div>
                    </div>

                    <div style={{ marginTop: '16px' }}>
                      <label className="modal-field-label">Warehouse Location</label>
                      <input id="inv-location" type="text" className="inventory-search__input" style={{ paddingLeft: '12px' }} placeholder="e.g. Aisle 4, Shelf B" defaultValue={editingProduct?.location || ""} />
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
              <button className="btn-primary-solid" onClick={async () => {
                const g = (id) => document.getElementById(id)?.value || '';
                const gn = (id) => parseFloat(document.getElementById(id)?.value) || 0;
                const stock = gn('inv-stock');
                const status = stock === 0 ? 'Out of Stock' : stock <= gn('inv-lowstock') ? 'Low Stock' : 'In Stock';
                const productData = {
                  name: g('inv-name'),
                  price: gn('inv-price'),
                  costPrice: gn('inv-cost'),
                  stock,
                  lowStockThreshold: gn('inv-lowstock') || 10,
                  category: selectedAddCategory,
                  barcode: barcodeValue,
                  hsnCode: g('inv-hsn'),
                  tax: parseInt(selectedTax.replace(/\D/g, '')) || 0,
                  unit: selectedUnit,
                  discount: gn('inv-discount'),
                  status,
                  description: g('inv-desc'),
                  supplierName: g('inv-supplier'),
                  supplierPhone: g('inv-supplier-phone'),
                  supplierEmail: g('inv-supplier-email'),
                  location: g('inv-location'),
                  image: editingProduct?.image || '',
                  history: editingProduct?.history || []
                };
                if (editingProduct) {
                  await updateProduct(editingProduct.id, { ...editingProduct, ...productData });
                } else {
                  await addProduct(productData);
                }
                setIsAddProductModalOpen(false);
              }}>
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
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>HSN/SAC:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.hsnCode || 'N/A'}</span></div>
                      <div><span style={{ color: 'var(--clr-text-muted)' }}>Tax Rate:</span> <span style={{ color: 'var(--clr-text)', fontWeight: 500 }}>{viewingProduct.tax ? `GST ${viewingProduct.tax}%` : 'N/A'}</span></div>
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
          <div className="kpi-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', borderRadius: '20px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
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
                          cursor: 'text', padding: '0 12px', 
                          height: '36px', border: '1px solid var(--clr-border)', 
                          borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--clr-surface)', 
                          width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500
                        }}
                        onClick={() => setBulkCategoryOpen(true)}
                      >
                        <input 
                          type="text" 
                          value={selectedBulkCategory} 
                          onChange={(e) => { setSelectedBulkCategory(e.target.value); setBulkCategoryOpen(true); }}
                          onFocus={() => setBulkCategoryOpen(true)}
                          placeholder="Select or type category"
                          style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--clr-text)', fontSize: '13px', fontWeight: 500 }}
                        />
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--clr-text-muted)', marginLeft: '8px', transform: bulkCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0 }}>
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
                          {['-- No Change --', 'Furniture', 'Electronics', 'Accessories', 'Audio', 'Displays', 'Components', 'Wearables']
                            .filter(cat => cat.toLowerCase().includes(selectedBulkCategory.toLowerCase()))
                            .map((cat, idx, arr) => (
                            <div 
                              key={cat}
                              style={{ 
                                padding: '10px 14px', fontSize: '13px', cursor: 'pointer', 
                                backgroundColor: selectedBulkCategory === cat ? 'var(--clr-primary-bg)' : 'transparent', 
                                color: selectedBulkCategory === cat ? 'var(--clr-primary)' : 'var(--clr-text)', 
                                fontWeight: selectedBulkCategory === cat ? 600 : 400,
                                borderBottom: idx < arr.length - 1 ? '1px solid var(--clr-border)' : 'none',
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
                      <label className="modal-field-label">Discount</label>
                      <div style={{ display: 'flex', border: '1px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                        <input type="number" className="inventory-search__input" style={{ paddingLeft: '12px', flex: 1, border: 'none', borderRadius: 0 }} placeholder="Leave blank" />
                        <div style={{ display: 'flex' }}>
                          <button className={`btn-outline ${bulkDiscountType === '%' ? 'active' : ''}`} style={{ padding: '0 8px', border: 'none', borderLeft: '1px solid var(--clr-border)', borderRadius: 0, backgroundColor: bulkDiscountType === '%' ? 'var(--clr-primary-bg)' : 'transparent', color: bulkDiscountType === '%' ? 'var(--clr-primary)' : 'var(--clr-text)' }} onClick={() => setBulkDiscountType('%')}>%</button>
                          <button className={`btn-outline ${bulkDiscountType === '₹' ? 'active' : ''}`} style={{ padding: '0 8px', border: 'none', borderLeft: '1px solid var(--clr-border)', borderRadius: 0, backgroundColor: bulkDiscountType === '₹' ? 'var(--clr-primary-bg)' : 'transparent', color: bulkDiscountType === '₹' ? 'var(--clr-primary)' : 'var(--clr-text)' }} onClick={() => setBulkDiscountType('₹')}>₹</button>
                        </div>
                      </div>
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
