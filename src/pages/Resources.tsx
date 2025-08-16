import { ArrowLeft, ExternalLink, BookOpen, Code, Users, Globe, Download, Shield, Gamepad2, Wallet, BarChart3, MessageCircle, Github, Twitter, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Resource link interface
 */
interface ResourceLink {
  title: string
  description: string
  url: string
  icon: React.ReactNode
  category: 'official' | 'development' | 'community' | 'tools' | 'social'
}

/**
 * Resources Page Component
 * 
 * Comprehensive collection of Saito-related resources including
 * official documentation, development tools, community links, and more.
 * 
 * @component
 * @returns {JSX.Element} Resources page
 */
function Resources() {
  const resources: ResourceLink[] = [
    // Official Resources
    {
      title: 'Saito Network',
      description: 'Official Saito Network website',
      url: 'https://saito.io',
      icon: <Globe className="w-5 h-5" />,
      category: 'official'
    },
    {
      title: 'Saito Documentation',
      description: 'Comprehensive technical documentation',
      url: 'https://docs.saito.io',
      icon: <BookOpen className="w-5 h-5" />,
      category: 'official'
    },
    {
      title: 'Saito Blog',
      description: 'Official announcements and updates',
      url: 'https://saito.io/blog',
      icon: <BookOpen className="w-5 h-5" />,
      category: 'official'
    },
    {
      title: 'Saito Arcade',
      description: 'Play-to-earn gaming platform',
      url: 'https://saito.io/arcade',
      icon: <Gamepad2 className="w-5 h-5" />,
      category: 'official'
    },
    {
      title: 'Saito Wallet',
      description: 'Official Saito wallet application',
      url: 'https://saito.io/wallet',
      icon: <Wallet className="w-5 h-5" />,
      category: 'official'
    },

    // Development Resources
    {
      title: 'Saito GitHub',
      description: 'Open source code repositories',
      url: 'https://github.com/saitotech',
      icon: <Github className="w-5 h-5" />,
      category: 'development'
    },
    {
      title: 'Developer Portal',
      description: 'Resources for developers building on Saito',
      url: 'https://saito.io/developers',
      icon: <Code className="w-5 h-5" />,
      category: 'development'
    },
    {
      title: 'Saito SDK',
      description: 'Software development kit for Saito',
      url: 'https://github.com/saitotech/saito-js',
      icon: <Code className="w-5 h-5" />,
      category: 'development'
    },
    {
      title: 'API Documentation',
      description: 'REST API endpoints and usage',
      url: 'https://docs.saito.io/api',
      icon: <Code className="w-5 h-5" />,
      category: 'development'
    },

    // Community Resources
    {
      title: 'Saito Discord',
      description: 'Official Discord community server',
      url: 'https://discord.gg/saito',
      icon: <MessageCircle className="w-5 h-5" />,
      category: 'community'
    },
    {
      title: 'Saito Twitter',
      description: 'Official Twitter account',
      url: 'https://twitter.com/saitonetwork',
      icon: <Twitter className="w-5 h-5" />,
      category: 'community'
    },
    {
      title: 'Saito Medium',
      description: 'Technical articles and updates',
      url: 'https://medium.com/@saito',
      icon: <BookOpen className="w-5 h-5" />,
      category: 'community'
    },
    {
      title: 'Saito YouTube',
      description: 'Video tutorials and updates',
      url: 'https://www.youtube.com/@saitonetwork',
      icon: <Youtube className="w-5 h-5" />,
      category: 'community'
    },
    {
      title: 'Community Forum',
      description: 'Community discussions and support',
      url: 'https://forum.saito.io',
      icon: <MessageCircle className="w-5 h-5" />,
      category: 'community'
    },

    // Tools and Utilities
    {
      title: 'Saito Explorer',
      description: 'Blockchain explorer and analytics',
      url: 'https://saito.io/explorer',
      icon: <BarChart3 className="w-5 h-5" />,
      category: 'tools'
    },
    {
      title: 'Network Status',
      description: 'Real-time network health and statistics',
      url: 'https://status.saito.io',
      icon: <Shield className="w-5 h-5" />,
      category: 'tools'
    },
    {
      title: 'Node Software',
      description: 'Download Saito node software',
      url: 'https://github.com/saitotech/saito/releases',
      icon: <Download className="w-5 h-5" />,
      category: 'tools'
    },
    {
      title: 'Testnet Faucet',
      description: 'Get testnet SAITO tokens',
      url: 'https://faucet.saito.io',
      icon: <Download className="w-5 h-5" />,
      category: 'tools'
    },
    {
      title: 'Network Monitor',
      description: 'Live network activity and metrics',
      url: 'https://monitor.saito.io',
      icon: <BarChart3 className="w-5 h-5" />,
      category: 'tools'
    }
  ]

  const categories = {
    official: { name: 'Official Resources', icon: <Globe className="w-5 h-5" />, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
    development: { name: 'Development', icon: <Code className="w-5 h-5" />, color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
    community: { name: 'Community', icon: <Users className="w-5 h-5" />, color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300' },
    tools: { name: 'Tools & Utilities', icon: <BarChart3 className="w-5 h-5" />, color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' }
  }

  const groupedResources = resources.reduce((acc, resource) => {
    if (!acc[resource.category]) {
      acc[resource.category] = []
    }
    acc[resource.category].push(resource)
    return acc
  }, {} as Record<string, ResourceLink[]>)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="p-2 bg-gray-100 dark:bg-dark-800 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-saito-600 to-saito-700 rounded-lg shadow-lg">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Saito Resources</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Official links, documentation, and community resources
            </p>
          </div>
        </div>
      </div>

      {/* Resources by Category */}
      <div className="space-y-8">
        {Object.entries(groupedResources).map(([category, categoryResources]) => (
          <div key={category} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${categories[category as keyof typeof categories].color}`}>
                {categories[category as keyof typeof categories].name}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryResources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="card-content">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 p-2 bg-saito-100 dark:bg-saito-800/30 rounded-lg group-hover:bg-saito-200 dark:group-hover:bg-saito-700/30 transition-colors">
                        {resource.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-saito-100 group-hover:text-saito-600 dark:group-hover:text-saito-300 transition-colors">
                            {resource.title}
                          </h3>
                          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-saito-600 transition-colors flex-shrink-0" />
                        </div>
                        <p className="text-sm text-gray-600 dark:text-saito-300">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links Section */}
      <div className="card">
        <div className="card-content">
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="https://saito.io/whitepaper"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-saito-800/20 hover:bg-gray-100 dark:hover:bg-saito-700/20 transition-colors"
            >
              <BookOpen className="w-5 h-5 text-saito-600" />
              <span className="font-medium">Whitepaper</span>
            </a>
            <a
              href="https://saito.io/roadmap"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-saito-800/20 hover:bg-gray-100 dark:hover:bg-saito-700/20 transition-colors"
            >
              <BarChart3 className="w-5 h-5 text-saito-600" />
              <span className="font-medium">Roadmap</span>
            </a>
            <a
              href="https://saito.io/team"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-saito-800/20 hover:bg-gray-100 dark:hover:bg-saito-700/20 transition-colors"
            >
              <Users className="w-5 h-5 text-saito-600" />
              <span className="font-medium">Team</span>
            </a>
            <a
              href="https://saito.io/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-saito-800/20 hover:bg-gray-100 dark:hover:bg-saito-700/20 transition-colors"
            >
              <Users className="w-5 h-5 text-saito-600" />
              <span className="font-medium">Careers</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resources
