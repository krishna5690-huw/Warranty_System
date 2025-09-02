import React from 'react';

const CompanyPortal: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ color: '#1890ff', marginBottom: '24px' }}>🏢 Company Portal</h1>
      <div style={{ 
        background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2>Company Portal Coming Soon</h2>
        <p>This portal will allow companies to manage products, mint warranties, and track inventory.</p>
      </div>
    </div>
  );
};

export default CompanyPortal;
