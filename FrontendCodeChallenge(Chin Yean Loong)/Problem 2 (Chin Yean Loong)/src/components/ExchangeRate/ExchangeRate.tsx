import './ExchangeRate.css'

interface ExchangeRateProps {
  fromToken: string
  toToken: string
  rate: number
}

const ExchangeRate = ({ fromToken, toToken, rate }: ExchangeRateProps) => {
  return (
    <div className="exchange-rate">
      <div className="exchange-rate-info">
        <span className="rate-label">Exchange Rate</span>
        <span className="rate-value">
          1 {fromToken} = {rate.toFixed(6)} {toToken}
        </span>
      </div>
    </div>
  )
}

export default ExchangeRate

