import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite Configuration
 * 
 * Development and build configuration for the Saito Block Explorer.
 * Includes React plugin, development server settings, and API proxy configuration.
 */
export default defineConfig({
  plugins: [react()],
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true, // Allow external connections
    cors: true, // Enable CORS for development
    
    // API proxy configuration for development
    proxy: {
      // Proxy Saito Explorer API calls to avoid CORS issues
      '/api': {
        target: 'https://saito.io/explorer',
        changeOrigin: true,
        secure: true,
        // Keep the original path structure
        rewrite: (path) => path,
        // Add request logging in development
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.error('Proxy error:', err)
          })
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Proxying:', req.method, req.url)
          })
        }
      }
    }
  },
  
  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true, // Generate source maps for debugging
    rollupOptions: {
      output: {
        // Optimize chunk splitting
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          icons: ['lucide-react']
        }
      }
    },
    // Optimize dependencies
    commonjsOptions: {
      include: [/node_modules/]
    }
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react']
  },
  
  // Environment variable handling
  define: {
    // Ensure environment variables are available
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development')
  }
})
