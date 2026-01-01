import { useState, useEffect, useMemo } from 'react'
import { useTokenPrices } from '../../services/useTokenPrices'
import TokenInput from '../TokenInput/TokenInput'
import SwapButton from '../SwapButton/SwapButton'
import ExchangeRate from '../ExchangeRate/ExchangeRate'
import './CurrencySwapForm.css'

const CurrencySwapForm = () => {
  const { tokens, loading: pricesLoading, error: pricesError, getExchangeRate } = useTokenPrices()
  
  const [fromToken, setFromToken] = useState<string>('')
  const [toToken, setToToken] = useState<string>('')
  const [fromAmount, setFromAmount] = useState<string>('')
  const [toAmount, setToAmount] = useState<string>('')
  const [isSwapping, setIsSwapping] = useState(false)
  const [swapSuccess, setSwapSuccess] = useState(false)
  const [errors, setErrors] = useState<{ fromAmount?: string; toAmount?: string; general?: string }>({})
  const [isFromFocused, setIsFromFocused] = useState(false)

  // Set default tokens when prices load
  useEffect(() => {
    if (tokens.length > 0 && !fromToken && !toToken) {
      setFromToken(tokens[0].symbol)
      if (tokens.length > 1) {
        setToToken(tokens[1].symbol)
      }
    }
  }, [tokens, fromToken, toToken])

  // Calculate exchange rate
  const exchangeRate = useMemo(() => {
    if (!fromToken || !toToken || fromToken === toToken) return null
    return getExchangeRate(fromToken, toToken)
  }, [fromToken, toToken, getExchangeRate])

  // Calculate toAmount when fromAmount changes
  useEffect(() => {
    if (isFromFocused && fromAmount && exchangeRate !== null) {
      const amount = parseFloat(fromAmount)
      if (!isNaN(amount) && amount > 0) {
        const calculated = (amount * exchangeRate).toFixed(6)
        setToAmount(calculated)
        setErrors((prev) => ({ ...prev, fromAmount: undefined }))
      } else if (fromAmount === '') {
        setToAmount('')
      }
    }
  }, [fromAmount, exchangeRate, isFromFocused])

  // Calculate fromAmount when toAmount changes
  useEffect(() => {
    if (!isFromFocused && toAmount && exchangeRate !== null) {
      const amount = parseFloat(toAmount)
      if (!isNaN(amount) && amount > 0) {
        const calculated = (amount / exchangeRate).toFixed(6)
        setFromAmount(calculated)
        setErrors((prev) => ({ ...prev, toAmount: undefined }))
      } else if (toAmount === '') {
        setFromAmount('')
      }
    }
  }, [toAmount, exchangeRate, isFromFocused])

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      newErrors.fromAmount = 'Please enter a valid amount'
    }

    if (!toAmount || parseFloat(toAmount) <= 0) {
      newErrors.toAmount = 'Please enter a valid amount'
    }

    if (!fromToken || !toToken) {
      newErrors.general = 'Please select both tokens'
    }

    if (fromToken === toToken) {
      newErrors.general = 'Please select different tokens'
    }

    if (exchangeRate === null) {
      newErrors.general = 'Unable to calculate exchange rate for selected tokens'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSwap = async () => {
    if (!validateForm()) {
      return
    }

    setIsSwapping(true)
    setSwapSuccess(false)
    setErrors({})

    // Simulate API call with delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSwapping(false)
    setSwapSuccess(true)

    // Reset success message after 3 seconds
    setTimeout(() => {
      setSwapSuccess(false)
      // Optionally reset form
      // setFromAmount('')
      // setToAmount('')
    }, 3000)
  }

  const handleSwitchTokens = () => {
    const tempToken = fromToken
    const tempAmount = fromAmount
    
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(tempAmount)
    setErrors({})
  }

  if (pricesLoading) {
    return (
      <div className="swap-form-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading token prices...</p>
        </div>
      </div>
    )
  }

  if (pricesError) {
    return (
      <div className="swap-form-container">
        <div className="error-state">
          <p>❌ Error loading token prices: {pricesError}</p>
          <p className="error-hint">Please refresh the page to try again.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="swap-form-container">
      <div className="swap-form">
        <TokenInput
          label="From"
          tokens={tokens}
          selectedToken={fromToken}
          amount={fromAmount}
          onTokenChange={setFromToken}
          onAmountChange={(value) => {
            setFromAmount(value)
            setIsFromFocused(true)
          }}
          onFocus={() => setIsFromFocused(true)}
          onBlur={() => setIsFromFocused(false)}
          error={errors.fromAmount}
          disabled={isSwapping}
        />

        <button
          className="switch-button"
          onClick={handleSwitchTokens}
          disabled={isSwapping || !fromToken || !toToken}
          aria-label="Switch tokens"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        </button>

        <TokenInput
          label="To"
          tokens={tokens}
          selectedToken={toToken}
          amount={toAmount}
          onTokenChange={setToToken}
          onAmountChange={(value) => {
            setToAmount(value)
            setIsFromFocused(false)
          }}
          onFocus={() => setIsFromFocused(false)}
          onBlur={() => setIsFromFocused(false)}
          error={errors.toAmount}
          disabled={isSwapping}
        />

        {exchangeRate !== null && fromToken && toToken && (
          <ExchangeRate
            fromToken={fromToken}
            toToken={toToken}
            rate={exchangeRate}
          />
        )}

        {errors.general && (
          <div className="error-message general-error">{errors.general}</div>
        )}

        {swapSuccess && (
          <div className="success-message">
            ✅ Swap successful! {fromAmount} {fromToken} → {toAmount} {toToken}
          </div>
        )}

        <SwapButton
          onClick={handleSwap}
          loading={isSwapping}
          disabled={!fromAmount || !toAmount || !fromToken || !toToken || fromToken === toToken}
        />
      </div>
    </div>
  )
}

export default CurrencySwapForm

