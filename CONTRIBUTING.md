# Contributing to Warranty Verification System

Thank you for your interest in contributing to the Warranty Verification System! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### **Reporting Bugs**
- Use the [Bug Report Template](.github/ISSUE_TEMPLATE/bug_report.md)
- Provide detailed steps to reproduce the issue
- Include environment information (OS, browser, Node.js version)
- Add screenshots if applicable

### **Suggesting Features**
- Use the [Feature Request Template](.github/ISSUE_TEMPLATE/feature_request.md)
- Describe the problem and proposed solution
- Consider alternatives and provide context

### **Code Contributions**
- Fork the repository
- Create a feature branch from `main`
- Make your changes
- Add tests if applicable
- Submit a pull request

## 🏗️ Development Setup

### **Prerequisites**
- Node.js (v18 or higher)
- npm or yarn
- Aptos CLI
- Petra Wallet extension

### **Local Development**
```bash
# Clone the repository
git clone https://github.com/venkateshn67/warranty-verification.git
cd warranty-verification

# Install frontend dependencies
cd warranty-frontend
npm install

# Start development server
npm start
```

### **Smart Contract Development**
```bash
# Install Aptos CLI
curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3

# Test smart contracts
aptos move test
```

## 📝 Code Style Guidelines

### **Frontend (React/TypeScript)**
- Use TypeScript for all new code
- Follow React best practices and hooks
- Use functional components with hooks
- Maintain consistent naming conventions
- Add proper error handling

### **Smart Contracts (Move)**
- Follow Move language best practices
- Add comprehensive tests
- Use proper access control
- Document all public functions

### **General**
- Write clear, descriptive commit messages
- Add comments for complex logic
- Keep functions small and focused
- Use meaningful variable and function names

## 🧪 Testing

### **Frontend Testing**
- Test all user interactions
- Verify responsive design
- Test wallet connection flows
- Ensure error handling works

### **Smart Contract Testing**
- Test all public functions
- Verify access control
- Test edge cases and error conditions
- Ensure proper resource management

## 📚 Documentation**

- Update README files when adding features
- Document new API endpoints
- Add inline code comments
- Update deployment instructions

## 🔄 Pull Request Process

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/warranty-verification.git
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Write your code
   - Add tests
   - Update documentation

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   # Create PR on GitHub
   ```

### **Commit Message Format**
Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

## 🚀 Deployment

### **Frontend Deployment**
```bash
npm run build
# Deploy dist/ folder to hosting service
```

### **Smart Contract Deployment**
```bash
aptos move publish --named-addresses warranty_system=YOUR_ADDRESS
```

## 🐛 Troubleshooting

### **Common Issues**
- **Wallet Connection**: Ensure Petra wallet is installed and connected to testnet
- **Build Errors**: Check Node.js version and clear node_modules
- **Contract Errors**: Verify Aptos CLI version and network configuration

### **Getting Help**
- Check existing issues and discussions
- Create a new issue with detailed information
- Join community discussions

## 📋 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Follow project guidelines

## 🎯 Areas for Contribution

### **High Priority**
- Bug fixes and stability improvements
- Security enhancements
- Performance optimizations
- Test coverage improvements

### **Medium Priority**
- New features and enhancements
- UI/UX improvements
- Documentation updates
- Code refactoring

### **Low Priority**
- Cosmetic changes
- Minor optimizations
- Additional examples

## 🙏 Recognition

Contributors will be recognized in:
- Repository README
- Release notes
- Project documentation

Thank you for contributing to the Warranty Verification System! 🚀
