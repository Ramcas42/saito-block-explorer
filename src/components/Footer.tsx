import { Github, Twitter, Globe, ExternalLink } from 'lucide-react'

/**
 * Footer component props interface
 */
interface FooterProps {
  /** Optional className for additional styling */
  className?: string
}

/**
 * Footer Component
 * 
 * Application footer with:
 * - About section with project description
 * - Quick links to important pages
 * - Social media links
 * - Copyright information
 * - Live network status indicator
 * 
 * @component
 * @param {FooterProps} props - Component props
 * @returns {JSX.Element} Footer component
 */
function Footer({ className = '' }: FooterProps) {
  /**
   * Quick links data
   */
  const quickLinks = [
    { name: 'Latest Blocks', href: '/' },
    { name: 'Network Stats', href: '/network-stats' },
    { name: 'News', href: '/news' },
    { name: 'Resources', href: '/resources' }
  ]

  /**
   * Social media links data
   */
  const socialLinks = [
    {
      name: 'Official Website',
      href: 'https://saito.io',
      icon: Globe,
      ariaLabel: 'Visit Saito official website'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/saitotech',
      icon: Github,
      ariaLabel: 'Visit Saito GitHub repository'
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/saitoofficial',
      icon: Twitter,
      ariaLabel: 'Follow Saito on Twitter'
    }
  ]

  return (
    <footer className={`bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-dark-700 ${className}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              <span className="bg-gradient-to-r from-saito-600 to-saito-purple-600 bg-clip-text text-transparent">
                Saito Block Explorer
              </span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Explore the decentralized Saito blockchain with our modern, user-friendly block explorer. 
              View transactions, blocks, addresses, and network statistics in real-time.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div 
                className="w-2 h-2 bg-saito-600 rounded-full animate-pulse"
                aria-label="Live network indicator"
              />
              <span className="text-xs text-saito-600 dark:text-saito-300 font-medium">
                Live Network
              </span>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-saito-600 dark:hover:text-saito-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Connect
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const IconComponent = link.icon
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-100 dark:bg-dark-700 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors group"
                    aria-label={link.ariaLabel}
                  >
                    <IconComponent className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-saito-600 dark:group-hover:text-saito-400" />
                  </a>
                )
              })}
            </div>
            <div className="mt-4">
              <a
                href="https://saito.io/arcade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-saito-600 dark:text-saito-400 hover:text-saito-700 dark:hover:text-saito-300 transition-colors"
              >
                <span>Saito Arcade</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-200 dark:border-dark-700 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} Saito Block Explorer. Built with ❤️ for the Saito community.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
