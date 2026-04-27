import React from 'react';
import QRCode from 'qrcode.react';

const UPIQR = ({ amount, billNumber }) => {
  const upiId = 'test.merchant@dummyupi';
  const merchant = 'IHUB Pharmacy';
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchant)}&am=${amount}&tn=${encodeURIComponent(billNumber)}`;

  return (
    <div className="upi-qr">
      <QRCode 
        value={upiLink}
        size={200}
        level="H"
        includeMargin={true}
      />
      <div className="upi-details">
        <p>Test UPI ID: {upiId}</p>
        <p>Amount: ₹{amount.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default UPIQR;