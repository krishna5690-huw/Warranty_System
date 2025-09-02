import React from 'react';

const AdminPortal: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ color: '#eb2f96', marginBottom: '24px' }}>👑 Admin Portal</h1>
      <div style={{ 
        background: 'linear-gradient(135deg, #eb2f96 0%, #f759ab 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2>Admin Portal Coming Soon</h2>
        <p>This portal will allow administrators to manage system roles, verify companies, and oversee operations.</p>
      </div>
    </div>
  );
};

export default AdminPortal;
