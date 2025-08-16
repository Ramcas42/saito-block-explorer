# Saito Block Explorer

A modern, responsive block explorer for the Saito blockchain with real-time price data and live block information.

## 🚀 Features

- **Real-time Block Data**: Live block information from the Saito network
- **Price Charts**: Interactive SAITO price charts with multiple timeframes (1H, 1D, 1W, 1M, 1Y)
- **Trending Tokens**: Live cryptocurrency prices with CoinGecko integration
- **Network Statistics**: Comprehensive blockchain metrics and market data
- **News Aggregation**: Real-time Saito-related news from multiple sources
- **Dark/Light Theme**: Toggle between themes with persistent preference
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Search Functionality**: Search for blocks, transactions, and addresses
- **Geometric Background**: Subtle isometric pattern matching Saito Arcade aesthetic
- **Loading Skeletons**: Smooth loading states for all components

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Sources**: 
  - CoinGecko API (price data)
  - Saito Explorer API (block data)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd saito-block-explorer

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# API Configuration
VITE_COINGECKO_API_URL=https://api.coingecko.com/api/v3
VITE_SAITO_EXPLORER_URL=https://saito.io/explorer

# News API Keys (Optional - for enhanced news functionality)
# Get free API keys from:
# - CryptoPanic: https://cryptopanic.com/developers/api/
# - NewsAPI: https://newsapi.org/register
VITE_CRYPTOPANIC_API_KEY=your_cryptopanic_api_key_here
VITE_NEWSAPI_KEY=your_newsapi_key_here

# Social Media API Keys (Optional - for social media integration)
# Get Twitter API key from: https://developer.twitter.com/
VITE_TWITTER_API_KEY=your_twitter_api_key_here

# Development Settings
VITE_DEV_PROXY_ENABLED=true
```

### API Endpoints

The application uses the following APIs:

#### CoinGecko API
- **Price Data**: `/simple/price?ids=saito&vs_currencies=usd&include_24hr_change=true`
- **Chart Data**: `/coins/saito/market_chart?vs_currency=usd&days={period}`
- **Rate Limit**: 50 calls/minute (free tier)

#### Saito Explorer API
- **Block Count**: `/api/getblockcount`
- **Block Hash**: `/api/getblockhash?index={height}`
- **Block Details**: `/api/getblock?hash={hash}`

#### News APIs (Optional)
- **CryptoPanic**: Cryptocurrency news and market sentiment
- **NewsAPI**: General news with crypto filtering
- **RSS Feeds**: Official Saito blog and Medium publications

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Footer component
│   ├── PriceChart.tsx  # SAITO price chart
│   ├── TrendingSection.tsx # Trending tokens
│   ├── LatestBlocks.tsx # Latest blocks display
│   └── ...
├── pages/              # Page components
│   ├── Home.tsx        # Dashboard page
│   ├── Block.tsx       # Block details page
│   ├── Transaction.tsx # Transaction details
│   └── Address.tsx     # Address details
├── App.tsx             # Main app component
└── main.tsx           # Entry point
```

## 🎨 Styling

The application uses Tailwind CSS with custom Saito branding:

### Color Scheme
- **Primary**: Saito Purple (`#8B5CF6` to `#7C3AED`)
- **Background**: Gradient from light gray to purple
- **Dark Mode**: Deep purple to dark gray gradients

### Custom Classes
- `.glass-effect`: Glassmorphism background
- `.card`: Consistent card styling
- `.saito-gradient`: Purple gradient backgrounds

## 🔄 Data Flow

### Price Data
1. **Initial Load**: Fetch current SAITO price and 24h data
2. **Chart Updates**: Fetch historical data based on selected timeframe
3. **Auto-refresh**: Update every 60 seconds

### Block Data
1. **Height Fetch**: Get latest block height from Saito explorer
2. **Hash Retrieval**: Fetch block hashes for recent blocks
3. **Details Fetch**: Get detailed block information
4. **Auto-refresh**: Update every 30 seconds

## 🚨 Error Handling

The application implements graceful error handling:

- **API Failures**: Fallback to cached/mock data
- **Network Issues**: Retry with exponential backoff
- **Invalid Data**: Display error messages with retry options
- **Rate Limiting**: Implement request throttling

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb configuration
- **Prettier**: Automatic code formatting
- **Comments**: JSDoc for all public functions

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Environment Considerations
- **CORS**: Configure proxy for development
- **API Keys**: Use environment variables for production
- **CDN**: Consider using a CDN for static assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Saito Network](https://saito.io)
- [Saito Arcade](https://saito.io/arcade)
- [CoinGecko API](https://www.coingecko.com/en/api)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
