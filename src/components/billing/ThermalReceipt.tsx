import React from 'react';
import type { Order } from '../../types';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
  order: Order;
}

export default function ThermalReceipt({ order }: Props) {
  return (
    <div className="thermal-receipt bg-white text-black p-4" style={{ fontFamily: "'Courier New', monospace", fontSize: '12px', lineHeight: '1.5', width: '280px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
        <div style={{ fontSize: '16px', fontWeight: 'bold' }}>AL-RAHIM BIRIYANI</div>
        <div style={{ fontSize: '10px' }}>123 Main Street, City Center</div>
        <div style={{ fontSize: '10px' }}>Phone: +91 98765 43210</div>
      </div>

      <div className="divider" style={{ borderTop: '1px dashed #000', margin: '8px 0' }} />

      {/* Order Info */}
      <div style={{ fontSize: '11px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Order: #{order.orderNumber}</span>
          <span>Table: {order.tableNumber}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
          <span>{new Date(order.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div>Cashier: {order.cashierName}</div>
        {order.customerName && <div>Customer: {order.customerName}</div>}
      </div>

      <div className="divider" style={{ borderTop: '1px dashed #000', margin: '8px 0' }} />

      {/* Items */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ fontSize: '11px', fontWeight: 'bold' }}>
            <td>Item</td>
            <td style={{ textAlign: 'center' }}>Qty</td>
            <td style={{ textAlign: 'right' }}>Price</td>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, i) => (
            <tr key={i} style={{ fontSize: '11px' }}>
              <td style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</td>
              <td style={{ textAlign: 'center' }}>{item.quantity}</td>
              <td style={{ textAlign: 'right' }}>₹{(item.price * item.quantity).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="divider" style={{ borderTop: '1px dashed #000', margin: '8px 0' }} />

      {/* Totals */}
      <div style={{ fontSize: '11px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Subtotal:</span>
          <span>₹{order.subtotal.toLocaleString()}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '14px', marginTop: '4px' }}>
          <span>TOTAL:</span>
          <span>₹{order.total.toLocaleString()}</span>
        </div>
      </div>

      <div className="divider" style={{ borderTop: '1px dashed #000', margin: '8px 0' }} />

      {/* Payment */}
      <div style={{ fontSize: '11px', textAlign: 'center' }}>
        <div>Payment: <span style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>{order.paymentMethod}</span></div>
      </div>

      <div className="divider" style={{ borderTop: '1px dashed #000', margin: '8px 0' }} />

      {/* QR Code */}
      <div style={{ textAlign: 'center', margin: '12px 0' }}>
        <QRCodeSVG
          value={`ALRAHIM-ORDER-${order.orderNumber}-${order.total}`}
          size={80}
          style={{ margin: '0 auto' }}
        />
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', fontSize: '12px', fontWeight: 'bold', marginTop: '8px' }}>
        Thank You! Visit Again 🙏
      </div>
      <div style={{ textAlign: 'center', fontSize: '9px', marginTop: '4px', color: '#666' }}>
        Powered by AL-RAHIM Billing System
      </div>
    </div>
  );
}
