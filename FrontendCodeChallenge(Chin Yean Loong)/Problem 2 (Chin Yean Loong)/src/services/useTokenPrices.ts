import { useState, useEffect } from 'react'
import { TokenPrice, Token } from '../types'

const PRICES_API_URL = 'https://interview.switcheo.com/prices.json'
const TOKEN_ICON_BASE_URL = 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens'

export const useTokenPrices = () => {
  const [tokens, setTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(PRICES_API_URL)
        if (!response.ok) {
          throw new Error('Failed to fetch token prices')
        }
        
        const prices: TokenPrice[] = await response.json()
        
        // Convert prices to tokens with icons
        const tokensWithIcons: Token[] = prices.map((price) => ({
          symbol: price.currency,
          name: price.currency,
          iconUrl: `${TOKEN_ICON_BASE_URL}/${price.currency}.svg`,
          price: price.price,
        }))
        
        // Sort tokens alphabetically
        tokensWithIcons.sort((a, b) => a.symbol.localeCompare(b.symbol))
        
        setTokens(tokensWithIcons)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred')
        console.error('Error fetching token prices:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPrices()
  }, [])

  const getTokenBySymbol = (symbol: string): Token | undefined => {
    return tokens.find((token) => token.symbol === symbol)
  }

  const getExchangeRate = (fromSymbol: string, toSymbol: string): number | null => {
    const fromToken = getTokenBySymbol(fromSymbol)
    const toToken = getTokenBySymbol(toSymbol)
    
    if (!fromToken?.price || !toToken?.price) {
      return null
    }
    
    // Exchange rate: how much of 'to' token you get for 1 'from' token
    return fromToken.price / toToken.price
  }

  return {
    tokens,
    loading,
    error,
    getTokenBySymbol,
    getExchangeRate,
  }
}

