import React from 'react';

const SellerPortal: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ color: '#52c41a', marginBottom: '24px' }}>🏪 Seller Portal</h1>
      <div style={{ 
        background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2>Seller Portal Coming Soon</h2>
        <p>This portal will allow sellers to manage sales, inventory, and track performance.</p>
      </div>
    </div>
  );
};

export default SellerPortal;
