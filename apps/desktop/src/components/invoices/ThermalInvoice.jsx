import React from 'react';
import './invoices.css';

const ThermalInvoice = ({ data }) => {
  const {
    invoiceNo, date, items, subtotal, discountAmount, taxAmount, grandTotal, transactionType
  } = data || {};

  return (
    <div className="invoice-wrapper layout-thermal">
      <div className="t-header">
        <h2>{transactionType === 'Purchase' ? 'PURCHASE VOUCHER' : 'EASY STORE'}</h2>
        <p>123 Market Street, NY 10001</p>
        <p>Phone: (555) 123-4567</p>
        <div className="t-divider"></div>
        <p>{transactionType === 'Purchase' ? 'Invoice' : 'Receipt'} #: {invoiceNo}</p>
        <p>Date: {date}</p>
      </div>
      <div className="t-divider"></div>
      <table className="t-table">
        <thead>
          <tr>
            <th>Item</th>
            <th className="num">Qty</th>
            <th className="num">Price</th>
          </tr>
        </thead>
        <tbody>
          {(items || []).map((item, idx) => (
            <tr key={idx}>
              <td>{item.name || 'Unknown Item'}</td>
              <td className="num">{item.qty}</td>
              <td className="num">₹{parseFloat(item.amount || 0).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="t-divider"></div>
      <div className="t-totals">
        <div className="row"><span>Subtotal:</span><span>₹{(subtotal || 0).toFixed(2)}</span></div>
        {(discountAmount || 0) > 0 && <div className="row"><span>Discount:</span><span>-₹{(discountAmount || 0).toFixed(2)}</span></div>}
        {(taxAmount || 0) > 0 && <div className="row"><span>Tax:</span><span>₹{(taxAmount || 0).toFixed(2)}</span></div>}
        <div className="row grand"><span>TOTAL:</span><span>₹{(grandTotal || 0).toFixed(2)}</span></div>
      </div>
      <div className="t-divider"></div>
      <div className="t-footer">
        <p>Thank you for shopping with us!</p>
        <p>Please come again.</p>
      </div>
    </div>
  );
};

export default ThermalInvoice;
