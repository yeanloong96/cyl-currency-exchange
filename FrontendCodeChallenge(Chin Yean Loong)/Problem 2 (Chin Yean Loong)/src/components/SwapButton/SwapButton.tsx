import './SwapButton.css'

interface SwapButtonProps {
  onClick: () => void
  loading: boolean
  disabled: boolean
}

const SwapButton = ({ onClick, loading, disabled }: SwapButtonProps) => {
  return (
    <button
      className={`swap-button ${loading ? 'loading' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <span className="button-spinner"></span>
          <span>Swapping...</span>
        </>
      ) : (
        'Swap Tokens'
      )}
    </button>
  )
}

export default SwapButton

