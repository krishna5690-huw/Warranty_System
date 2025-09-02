import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { AptosClient, AptosAccount } from 'aptos';
// import { blockchainService } from '../services/blockchainService';

interface WalletContextType {
  isConnected: boolean;
  account: AptosAccount | null;
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  userRole: 'customer' | 'company' | 'seller' | 'service_center' | 'admin' | null;
  setUserRole: (role: 'customer' | 'company' | 'seller' | 'service_center' | 'admin') => void;
  client: AptosClient;
  accountBalance: number;
  refreshBalance: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState<AptosAccount | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<'customer' | 'company' | 'seller' | 'service_center' | 'admin' | null>(null);
  const [accountBalance, setAccountBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize Aptos client for testnet
  const client = new AptosClient('https://fullnode.testnet.aptoslabs.com/v1');

  // Get Petra wallet instance
  const getPetraWallet = () => {
    try {
      if (typeof window !== 'undefined' && 'aptos' in window) {
        return (window as any).aptos;
      }
      return null;
    } catch (err) {
      console.error('Error getting Petra wallet:', err);
      return null;
    }
  };

  // Refresh account balance
  const refreshBalance = async () => {
    if (address) {
      try {
        setError(null);
        // const balance = await blockchainService.getAccountBalance(address);
        // setAccountBalance(balance);
        // For now, set a mock balance
        setAccountBalance(Math.floor(Math.random() * 1000));
      } catch (error) {
        console.error('Failed to refresh balance:', error);
        setError('Failed to refresh balance');
      }
    }
  };

  // Connect to Petra wallet
  const connect = async () => {
    try {
      setError(null);
      const petraWallet = getPetraWallet();
      
      if (!petraWallet) {
        throw new Error('Petra wallet not found. Please install the Petra wallet extension.');
      }

      // Request connection
      const response = await petraWallet.connect();
      
      if (response.address) {
        // Create Aptos account from the connected address
        const connectedAccount = new AptosAccount();
        
        setAccount(connectedAccount);
        setAddress(response.address);
        setIsConnected(true);
        
        // Store connection state in localStorage
        localStorage.setItem('walletConnected', 'true');
        localStorage.setItem('walletAddress', response.address);
        
        // Get account balance
        await refreshBalance();
        
        // Try to determine user role from blockchain data
        await determineUserRole(response.address);
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setError(error instanceof Error ? error.message : 'Failed to connect wallet');
      throw error;
    }
  };

  // Disconnect wallet
  const disconnect = () => {
    try {
      const petraWallet = getPetraWallet();
      if (petraWallet) {
        petraWallet.disconnect();
      }
      
      setAccount(null);
      setAddress(null);
      setIsConnected(false);
      setUserRole(null);
      setAccountBalance(0);
      setError(null);
      
      // Clear localStorage
      localStorage.removeItem('walletConnected');
      localStorage.removeItem('walletAddress');
      localStorage.removeItem('userRole');
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  // Determine user role from blockchain data
  const determineUserRole = async (_walletAddress: string) => {
    try {
      setError(null);
      // Use blockchain service to determine role
      // const role = await blockchainService.getUserRole(walletAddress);
      
      // if (role) {
      //   setUserRole(role as any);
      //   localStorage.setItem('userRole', role);
      // } else {
        // Default to customer if no specific role is found
        setUserRole('customer');
        localStorage.setItem('userRole', 'customer');
      // }
    } catch (error) {
      console.error('Failed to determine user role:', error);
      // Default to customer on error
      setUserRole('customer');
      localStorage.setItem('userRole', 'customer');
    }
  };

  // Check for existing connection on mount
  useEffect(() => {
    const checkExistingConnection = async () => {
      try {
        setError(null);
        const petraWallet = getPetraWallet();
        
        if (petraWallet && localStorage.getItem('walletConnected') === 'true') {
          const address = localStorage.getItem('walletAddress');
          const role = localStorage.getItem('userRole') as any;
          
          if (address) {
            const connectedAccount = new AptosAccount();
            
            setAccount(connectedAccount);
            setAddress(address);
            setIsConnected(true);
            
            // Get account balance
            await refreshBalance();
            
            if (role) {
              setUserRole(role);
            } else {
              await determineUserRole(address);
            }
          }
        }
      } catch (error) {
        console.error('Failed to restore wallet connection:', error);
        setError('Failed to restore wallet connection');
        // Clear invalid connection data
        localStorage.removeItem('walletConnected');
        localStorage.removeItem('walletAddress');
        localStorage.removeItem('userRole');
      } finally {
        setIsLoading(false);
      }
    };

    checkExistingConnection();
    
    // Fallback: if for some reason the connection check doesn't complete, set loading to false after a timeout
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    
    return () => clearTimeout(timeoutId);
  }, []);

  // Listen for wallet connection changes
  useEffect(() => {
    const petraWallet = getPetraWallet();
    
    if (petraWallet) {
      const handleAccountChange = async (newAccount: any) => {
        try {
          if (newAccount.address) {
            setAddress(newAccount.address);
            localStorage.setItem('walletAddress', newAccount.address);
            await refreshBalance();
            await determineUserRole(newAccount.address);
          } else {
            disconnect();
          }
        } catch (error) {
          console.error('Error handling account change:', error);
        }
      };

      const handleDisconnect = () => {
        disconnect();
      };

      try {
        petraWallet.onAccountChange(handleAccountChange);
        petraWallet.onDisconnect(handleDisconnect);
      } catch (error) {
        console.error('Error setting up wallet listeners:', error);
      }

      return () => {
        try {
          petraWallet.offAccountChange(handleAccountChange);
          petraWallet.offDisconnect(handleDisconnect);
        } catch (error) {
          console.error('Error cleaning up wallet listeners:', error);
        }
      };
    }
  }, []);

  const value: WalletContextType = {
    isConnected,
    account,
    address,
    connect,
    disconnect,
    userRole,
    setUserRole,
    client,
    accountBalance,
    refreshBalance,
    isLoading,
    error
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
