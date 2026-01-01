import { Token } from '../../types'
import './TokenInput.css'

interface TokenInputProps {
  label: string
  tokens: Token[]
  selectedToken: string
  amount: string
  onTokenChange: (symbol: string) => void
  onAmountChange: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  error?: string
  disabled?: boolean
}

const TokenInput = ({
  label,
  tokens,
  selectedToken,
  amount,
  onTokenChange,
  onAmountChange,
  onFocus,
  onBlur,
  error,
  disabled,
}: TokenInputProps) => {
  const selectedTokenData = tokens.find((t) => t.symbol === selectedToken)

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Allow only numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      onAmountChange(value)
    }
  }

  return (
    <div className={`token-input ${error ? 'has-error' : ''}`}>
      <label className="token-input-label">{label}</label>
      <div className="token-input-wrapper">
        <input
          type="text"
          className="token-amount-input"
          value={amount}
          onChange={handleAmountChange}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder="0.00"
          disabled={disabled}
        />
        <div className="token-selector">
          {selectedTokenData && (
            <img
              src={selectedTokenData.iconUrl}
              alt={selectedTokenData.symbol}
              className="token-icon"
              onError={(e) => {
                // Fallback to a placeholder if image fails to load
                const target = e.target as HTMLImageElement
                target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>'
              }}
            />
          )}
          <select
            className="token-select"
            value={selectedToken}
            onChange={(e) => onTokenChange(e.target.value)}
            disabled={disabled}
          >
            {tokens.map((token) => (
              <option key={token.symbol} value={token.symbol}>
                {token.symbol}
                {token.price ? ` ($${token.price.toFixed(2)})` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && <div className="token-input-error">{error}</div>}
      {selectedTokenData?.price && amount && !isNaN(parseFloat(amount)) && (
        <div className="token-usd-value">
          ≈ ${(parseFloat(amount) * selectedTokenData.price).toFixed(2)} USD
        </div>
      )}
    </div>
  )
}

export default TokenInput

