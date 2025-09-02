import React from 'react';

const CustomerPortal: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ color: '#722ed1', marginBottom: '24px' }}>👤 Customer Portal</h1>
      <div style={{ 
        background: 'linear-gradient(135deg, #722ed1 0%, #9254de 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2>Customer Portal Coming Soon</h2>
        <p>This portal will allow customers to view warranties, transfer tokens, and verify validity.</p>
      </div>
    </div>
  );
};

export default CustomerPortal;
