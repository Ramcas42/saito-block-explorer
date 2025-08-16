/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_COINGECKO_API_URL: string
  readonly VITE_SAITO_EXPLORER_URL: string
  readonly VITE_CRYPTOPANIC_API_KEY: string
  readonly VITE_NEWSAPI_KEY: string
  readonly VITE_TWITTER_API_KEY: string
  readonly VITE_DEV_PROXY_ENABLED: string
  readonly DEV: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

