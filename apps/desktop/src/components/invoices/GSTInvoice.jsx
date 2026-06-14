import React from 'react';
import './invoices.css';

const GSTInvoice = ({ data }) => {
  const {
    invoiceNo, date, customer, customerAddress, customerGstin, placeOfSupply,
    items, subtotal, taxAmount, transactionType
  } = data || {};

  return (
    <div className="invoice-wrapper layout-gst">
      <div className="g-header">
        <h1>{transactionType === 'Purchase' ? 'PURCHASE INVOICE / VOUCHER' : 'TAX INVOICE'}</h1>
        <p>(Under Section 31 of GST Act)</p>
      </div>
      
      <div className="g-grid">
        <div className="g-box">
          <h4>{transactionType === 'Purchase' ? 'Buyer Details (Billed To)' : 'Supplier Details'}</h4>
          <strong>EASYBILL ENTERPRISES</strong><br/>
          123 Industrial Area, Phase 1, New Delhi - 110020<br/>
          <strong>GSTIN:</strong> 07AAAAA0000A1Z5<br/>
          <strong>State:</strong> Delhi (07)
        </div>
        <div className="g-box">
          <h4>Invoice Details</h4>
          <strong>Invoice No:</strong> {invoiceNo}<br/>
          <strong>Date:</strong> {date}<br/>
          <strong>Place of Supply:</strong> {placeOfSupply}
        </div>
        <div className="g-box" style={{ borderBottom: 'none' }}>
          <h4>{transactionType === 'Purchase' ? 'Supplier Details (Billed From)' : 'Buyer Details (Billed To)'}</h4>
          <strong>{customer || (transactionType === 'Purchase' ? 'Cash Supplier' : 'Cash Customer')}</strong><br/>
          {customerAddress && <>{customerAddress}<br/></>}
          <strong>GSTIN:</strong> {customerGstin || 'URD'}<br/>
        </div>
        <div className="g-box" style={{ borderBottom: 'none' }}>
          <h4>Shipping Details (Shipped To)</h4>
          {transactionType === 'Purchase' ? 'Same as Buyer Details' : 'Same as Buyer Details'}
        </div>
      </div>

      <table className="g-table">
        <thead>
          <tr>
            <th rowSpan="2">S.No</th>
            <th rowSpan="2" className="left" style={{ width: '30%' }}>Product Description</th>
            <th rowSpan="2">HSN/SAC</th>
            <th rowSpan="2">Qty</th>
            <th rowSpan="2">Rate</th>
            <th rowSpan="2">Taxable Val</th>
            <th colSpan="2">Tax</th>
            <th rowSpan="2">Total Amount</th>
          </tr>
          <tr>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {(items || []).map((item, idx) => {
             const amount = parseFloat(item.amount || 0);
             const itemTax = parseFloat(item.taxAmount || 0);
             return (
               <tr key={idx}>
                 <td>{idx + 1}</td>
                 <td className="left">{item.name || 'Unknown Item'}</td>
                 <td>{item.hsnCode || '-'}</td>
                 <td>{item.qty}</td>
                 <td className="right">{parseFloat(item.rate || 0).toFixed(2)}</td>
                 <td className="right">{amount.toFixed(2)}</td>
                 <td>{item.taxRate || 0}%</td>
                 <td className="right">{itemTax.toFixed(2)}</td>
                 <td className="right">{(amount + itemTax).toFixed(2)}</td>
               </tr>
             );
          })}
          <tr className="g-totals-row">
            <td colSpan="5" className="right">Total</td>
            <td className="right">{(subtotal || 0).toFixed(2)}</td>
            <td></td>
            <td className="right">{(taxAmount || 0).toFixed(2)}</td>
            <td className="right">{((subtotal || 0) + (taxAmount || 0)).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      <div className="g-footer">
        <div className="g-terms">
          <strong>Terms & Conditions:</strong>
          <ol>
            <li>Goods once sold will not be taken back.</li>
            <li>Interest @ 18% p.a. will be charged if payment is delayed beyond 30 days.</li>
            <li>Subject to New Delhi jurisdiction.</li>
          </ol>
        </div>
        <div className="g-sign">
          For EASYBILL ENTERPRISES<br/><br/><br/>
          Authorized Signatory
        </div>
      </div>
    </div>
  );
};

export default GSTInvoice;
