import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CompanyPortal from './components/CompanyPortal';
import SellerPortal from './components/SellerPortal';
import CustomerPortal from './components/CustomerPortal';
import ServiceCenterPortal from './components/ServiceCenterPortal';
import AdminPortal from './components/AdminPortal';
import WalletConnect from './components/WalletConnect';
import { ErrorBoundary } from 'react-error-boundary';

// Error Fallback Component
const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) => {
  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'center',
      background: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      margin: '20px'
    }}>
      <h2>Something went wrong:</h2>
      <pre style={{ color: 'red', textAlign: 'left', overflow: 'auto' }}>{error.message}</pre>
      <button 
        onClick={resetErrorBoundary}
        style={{
          background: '#1890ff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Try again
      </button>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <WalletProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/company" element={<CompanyPortal />} />
              <Route path="/seller" element={<SellerPortal />} />
              <Route path="/customer" element={<CustomerPortal />} />
              <Route path="/service-center" element={<ServiceCenterPortal />} />
              <Route path="/admin" element={<AdminPortal />} />
              <Route path="/connect" element={<WalletConnect />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </WalletProvider>
    </ErrorBoundary>
  );
}

export default App;
