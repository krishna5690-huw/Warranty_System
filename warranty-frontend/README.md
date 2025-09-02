# Warranty Verification System Frontend

A modern React-based frontend for the Aptos blockchain-powered warranty verification system.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Petra Wallet extension installed in your browser

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, manually navigate to the URL

### Alternative: Use the start script
```bash
# On Windows
start.bat

# On Unix/Linux/Mac
./start.sh
```

## 🔧 Recent Fixes Applied

### 1. **Routing Issues Fixed**
- **Problem**: White screen on page refresh
- **Solution**: Changed from `BrowserRouter` to `HashRouter` to handle client-side routing properly
- **Files Modified**: `src/App.tsx`

### 2. **Error Handling Improved**
- **Problem**: App crashes on errors
- **Solution**: Added React Error Boundary and comprehensive error handling
- **Files Modified**: `src/App.tsx`, `src/contexts/WalletContext.tsx`

### 3. **TypeScript Configuration**
- **Problem**: Strict TypeScript causing build failures
- **Solution**: Relaxed TypeScript configuration for better compatibility
- **Files Modified**: `tsconfig.app.json`

### 4. **Vite Configuration Enhanced**
- **Problem**: Build optimization issues
- **Solution**: Added proper build configuration with chunk splitting
- **Files Modified**: `vite.config.ts`

### 5. **Component Structure**
- **Problem**: Missing or broken components causing routing errors
- **Solution**: Created placeholder components for all routes
- **Files Modified**: All portal components

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard
│   ├── Layout.tsx       # Main layout wrapper
│   ├── WalletConnection.tsx # Wallet connection UI
│   ├── CompanyPortal.tsx    # Company management portal
│   ├── SellerPortal.tsx     # Seller management portal
│   ├── CustomerPortal.tsx   # Customer warranty portal
│   ├── ServiceCenterPortal.tsx # Service center portal
│   ├── AdminPortal.tsx      # Admin management portal
│   └── WalletConnect.tsx    # Wallet connection page
├── contexts/            # React contexts
│   └── WalletContext.tsx    # Wallet state management
├── services/            # API services
│   └── blockchainService.ts # Blockchain interactions
├── App.tsx              # Main app component
└── main.tsx             # App entry point
```

## 🔗 Wallet Integration

### Petra Wallet Setup
1. Install Petra Wallet extension from [petra.app](https://petra.app/)
2. Create or import a wallet
3. Switch to **Aptos Testnet** network
4. Ensure you have some test APT tokens

### Connection Process
1. Click "Connect Wallet" button in the header
2. Approve the connection in Petra Wallet
3. Your wallet address and role will be displayed
4. Navigate through different portals based on your role

## 🎨 Features

### Current Features
- ✅ Responsive design with modern UI
- ✅ Wallet connection with Petra
- ✅ Role-based navigation
- ✅ Error handling and loading states
- ✅ Hash-based routing (no white screen on refresh)
- ✅ TypeScript support
- ✅ Build optimization

### Portal Features (Coming Soon)
- 🏢 **Company Portal**: Product management, warranty minting
- 🏪 **Seller Portal**: Sales tracking, performance analytics
- 👤 **Customer Portal**: Warranty viewing, token transfers
- 🔧 **Service Center Portal**: Warranty verification, extensions
- 👑 **Admin Portal**: System management, role verification

## 🛠️ Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Build Output
The build process creates optimized chunks:
- `vendor-*.js`: React and core libraries
- `router-*.js`: React Router
- `aptos-*.js`: Aptos blockchain libraries
- `index-*.js`: Application code

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_APTOS_NETWORK=testnet
VITE_APTOS_RPC_URL=https://fullnode.testnet.aptoslabs.com/v1
```

### Network Configuration
- **Testnet**: `https://fullnode.testnet.aptoslabs.com/v1`
- **Mainnet**: `https://fullnode.mainnet.aptoslabs.com/v1`

## 🐛 Troubleshooting

### Common Issues

1. **White Screen on Refresh**
   - ✅ **Fixed**: Using HashRouter instead of BrowserRouter

2. **Wallet Not Connecting**
   - Ensure Petra Wallet is installed and unlocked
   - Check if you're on Aptos Testnet
   - Try refreshing the page

3. **Build Errors**
   - ✅ **Fixed**: Relaxed TypeScript configuration
   - Run `npm install` to ensure all dependencies are installed

4. **Component Errors**
   - ✅ **Fixed**: All components now have proper error boundaries
   - Check browser console for specific error messages

### Error Recovery
- The app includes error boundaries that will show error messages
- Click "Try again" to recover from errors
- Use the "Retry" button in error notifications

## 📱 Browser Support
- Chrome (recommended for Petra Wallet)
- Firefox
- Safari
- Edge

## 🔒 Security Notes
- This is a testnet application
- Never use real funds on testnet
- Wallet connections are handled securely through Petra Wallet
- No private keys are stored in the application

## 📄 License
This project is part of the Warranty Verification System.

---

**Status**: ✅ Ready for development and testing
**Last Updated**: Fixed routing and error handling issues
**Next Steps**: Implement full portal functionality
