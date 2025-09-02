import React from 'react';
import { useNavigate } from 'react-router-dom';

const WalletConnect: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ color: '#1890ff', marginBottom: '24px' }}>🔗 Wallet Connection</h1>
      <div style={{ 
        background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2>Connect Your Wallet</h2>
        <p>Please connect your Petra wallet to access the warranty management system.</p>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.3)',
            padding: '12px 24px',
            borderRadius: '8px',
            cursor: 'pointer',
            marginTop: '16px',
            fontSize: '16px'
          }}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default WalletConnect;
