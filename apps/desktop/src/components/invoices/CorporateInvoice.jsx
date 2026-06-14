import React from 'react';
import './invoices.css';

const CorporateInvoice = ({ data }) => {
  const {
    invoiceNo, date, dueDate, customer, customerAddress, customerEmail,
    items, subtotal, discountAmount, taxAmount, grandTotal, transactionType
  } = data || {};

  return (
    <div className="invoice-wrapper layout-corporate">
      <div className="c-accent-bar"></div>
      <div className="c-header">
        <div className="c-logo">
          <div className="c-logo-icon"></div> Easybill Corp
        </div>
        <div className="c-title">{transactionType === 'Purchase' ? 'PURCHASE INVOICE' : 'INVOICE'}</div>
      </div>
      
      <div className="c-info-grid">
        <div className="c-info-block">
          <h3>{transactionType === 'Purchase' ? 'Billed From (Supplier):' : 'Billed To:'}</h3>
          <p>
            <strong>{customer || (transactionType === 'Purchase' ? 'Cash Supplier' : 'Cash Customer')}</strong><br/>
            {customerAddress && <>{customerAddress}<br/></>}
            {customerEmail && <>{customerEmail}<br/></>}
          </p>
        </div>
        <div className="c-info-block" style={{ textAlign: 'right' }}>
          <h3>Invoice Details:</h3>
          <p>
            <strong>Invoice No:</strong> {invoiceNo}<br/>
            <strong>Date of Issue:</strong> {date}<br/>
            <strong>Due Date:</strong> {dueDate}
          </p>
        </div>
      </div>

      <table className="c-table">
        <thead>
          <tr>
            <th>Description</th>
            <th>HSN/SAC</th>
            <th className="num">Rate</th>
            <th className="num">Qty</th>
            <th className="num">Tax</th>
            <th className="num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {(items || []).map((item, idx) => {
            const amount = parseFloat(item.amount || 0);
            const itemTax = parseFloat(item.taxAmount || 0);
            return (
              <tr key={idx}>
                <td>{item.name || 'Unknown Item'}</td>
                <td>{item.hsnCode || '-'}</td>
                <td className="num">₹{parseFloat(item.rate || 0).toFixed(2)}</td>
                <td className="num">{item.qty}</td>
                <td className="num">₹{itemTax.toFixed(2)} ({item.taxRate || 0}%)</td>
                <td className="num">₹{(amount + itemTax).toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="c-summary">
        <div className="c-summary-box">
          <div className="c-summary-row"><span>Subtotal:</span> <span>₹{(subtotal || 0).toFixed(2)}</span></div>
          {(discountAmount || 0) > 0 && <div className="c-summary-row"><span>Discount:</span> <span>-₹{(discountAmount || 0).toFixed(2)}</span></div>}
          <div className="c-summary-row"><span>Tax:</span> <span>₹{(taxAmount || 0).toFixed(2)}</span></div>
          <div className="c-summary-total"><span>Total Due:</span> <span>₹{(grandTotal || 0).toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
};

export default CorporateInvoice;
