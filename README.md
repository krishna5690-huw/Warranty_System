# 🛡️ Warranty Verification System

A comprehensive blockchain-based warranty management system built on the Aptos blockchain. This system enables companies to mint digital warranty NFTs, customers to own and transfer warranties, and service centers to verify warranty validity.

## 🌟 Features

### 🏢 **Company Portal**
- Product management and warranty minting
- Company verification system
- Inventory tracking and statistics

### 🏪 **Seller Portal**
- Warranty token management
- Sales performance tracking
- Reputation system with points and levels

### 👤 **Customer Portal**
- Warranty token ownership
- Transfer functionality for second-hand sales
- Warranty verification and status checking

### 🔧 **Service Center Portal**
- Warranty verification services
- Warranty extension capabilities
- Service tracking and statistics

### 👑 **Admin Portal**
- System role management
- Company verification oversight
- Service center management

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Petra Wallet extension installed in your browser
- Aptos CLI (for smart contract deployment)

### Frontend Setup
```bash
cd warranty-frontend
npm install
npm run dev
```

### Smart Contract Setup
```bash
# Install Aptos CLI
curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3

# Build and deploy contracts
aptos move compile
aptos move test
aptos move publish
```

## 🏗️ Project Structure

```
warranty_verification/
├── warranty-frontend/          # React frontend application
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── contexts/           # React contexts
│   │   ├── services/           # API services
│   │   └── App.tsx            # Main app component
│   ├── package.json
│   └── README.md
├── sources/                    # Move smart contracts
│   └── warranty_nft.move
├── tests/                      # Smart contract tests
│   └── warranty_nft_test.move
├── scripts/                    # Deployment scripts
│   ├── publish.bat
│   ├── set_roles.bat
│   └── upgrade.bat
└── README.md                   # This file
```

## 🔗 Smart Contract

### Contract Address
```
0x1948138c42b20f0c589f1861c589bc6b09943502aa6d9f5ffae278d67e5c59a3
```

### Key Functions
- `mint_warranty`: Create new warranty NFTs
- `transfer_warranty`: Transfer warranty ownership
- `verify_warranty`: Verify warranty validity
- `extend_warranty`: Extend warranty period

## 🎯 Key Workflows

### 1. Warranty Creation Flow
```
Company → Mint Warranty → Seller → Customer
```

### 2. Second-Hand Sale Flow
```
Customer → Transfer Token → New Owner
```

### 3. Warranty Verification Flow
```
Service Center → Verify Token → Extend (Optional)
```

### 4. Company Verification Flow
```
Company Registration → Admin Review → Verification
```

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Custom CSS with modern design
- **Wallet Integration**: Petra Wallet Adapter
- **Routing**: React Router DOM

### Blockchain
- **Platform**: Aptos Blockchain
- **Language**: Move
- **Network**: Testnet (configurable for mainnet)
- **Token Standard**: Aptos Token Objects

## 🌐 Network Configuration

The application is configured for **Aptos Testnet**:

- **Network Name**: Aptos Testnet
- **RPC URL**: https://fullnode.testnet.aptoslabs.com/v1
- **Chain ID**: 2
- **Currency Symbol**: APT

## 📱 Supported Wallets

- **Petra Wallet** (Primary support)
- More wallet options coming soon

## 🔧 Development

### Available Scripts

#### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

#### Smart Contracts
```bash
aptos move compile    # Compile contracts
aptos move test       # Run tests
aptos move publish    # Deploy to network
```

## 🧪 Testing

### Manual Testing
1. Connect Petra wallet
2. Navigate through different portals
3. Test wallet connection/disconnection
4. Verify responsive design on mobile

### Integration Testing
- Test smart contract function calls
- Verify wallet transaction signing
- Check event handling and state updates

## 🚀 Deployment

### Frontend Deployment
```bash
cd warranty-frontend
npm run build
```

The built files in `dist/` can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

### Smart Contract Deployment
```bash
aptos move publish --named-addresses warranty_nft=<your-account-address>
```

## 🔒 Security Considerations

- Wallet connection validation
- Role-based access control
- Input sanitization
- Secure transaction handling
- Smart contract security audits

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the smart contract code

## 🔮 Roadmap

- [ ] Multi-wallet support
- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Integration with other blockchains
- [ ] API for third-party integrations
- [ ] Advanced warranty features

## 📊 Recent Updates

### ✅ Fixed Issues
- White screen on page refresh (HashRouter implementation)
- Error handling and recovery mechanisms
- TypeScript configuration optimization
- Build process improvements
- Component structure and routing fixes

### 🚀 New Features
- Modern responsive UI design
- Comprehensive error boundaries
- Optimized build configuration
- Enhanced wallet integration
- Role-based navigation system

---

**Built with ❤️ for the Aptos ecosystem**

**Repository**: [https://github.com/krishna5690-huw/Warranty_System](https://github.com/krishna5690-huw/Warranty_System)

**Author**: [Krishna Prasanth Jupudi](https://github.com/krishna5690-huw)


