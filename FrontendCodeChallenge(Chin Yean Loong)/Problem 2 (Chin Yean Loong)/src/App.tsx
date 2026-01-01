import CurrencySwapForm from './components/CurrencySwapForm/CurrencySwapForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1>💱 CYL Currency Swap</h1>
        <p>Exchange tokens instantly with real-time rates</p>
      </div>
      <CurrencySwapForm />
    </div>
  )
}

export default App

