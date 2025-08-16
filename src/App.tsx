import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Block from './pages/Block'
import Transaction from './pages/Transaction'
import Address from './pages/Address'
import SearchResults from './pages/SearchResults'
import NetworkStats from './pages/NetworkStats'
import News from './pages/News'
import Resources from './pages/Resources'

/**
 * Main Application Component
 * 
 * Sets up the routing structure for the Saito Block Explorer application.
 * All routes are wrapped in the Layout component which provides consistent
 * header, footer, and background styling.
 * 
 * @component
 * @returns {JSX.Element} The main application with routing
 */
function App() {
  return (
    <Layout>
      <Routes>
        {/* Dashboard - Main explorer page with price charts and latest blocks */}
        <Route path="/" element={<Home />} />
        
        {/* Block Details - Individual block information */}
        <Route path="/block/:hash" element={<Block />} />
        
        {/* Transaction Details - Individual transaction information */}
        <Route path="/tx/:hash" element={<Transaction />} />
        
        {/* Address Details - Address balance and transaction history */}
        <Route path="/address/:address" element={<Address />} />
        
        {/* Search Results - Comprehensive search results page */}
        <Route path="/search" element={<SearchResults />} />
        
        {/* Network Statistics - Comprehensive network metrics */}
        <Route path="/network-stats" element={<NetworkStats />} />
        
        {/* News - Comprehensive news and updates */}
        <Route path="/news" element={<News />} />
        
        {/* Resources - Official links and documentation */}
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Layout>
  )
}

export default App
