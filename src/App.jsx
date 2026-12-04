import { useState } from 'react'
import './App.css'

const CORRECT_PIN = '9999'

function App() {
  const [pin, setPin] = useState('')
  const [status, setStatus] = useState('locked') // 'locked' | 'unlocked' | 'denied'

  const handleSubmit = (e) => {
    e.preventDefault()

    if (status === 'unlocked') {
      setStatus('locked')
      setPin('')
      return
    }

    if (pin === CORRECT_PIN) {
      setStatus('unlocked')
    } else {
      setStatus('denied')
    }
  }

  const handlePinChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4)
    setPin(digitsOnly)
    if (status === 'denied') {
      setStatus('locked')
    }
  }

  return (
    <div className="page-wrapper">
      <main className="lock-card">
        <div className="icon-circle" aria-hidden="true">
          🔐
        </div>

        <h1 className="card-title">Smart Door Lock</h1>
        <p className="card-subtitle">Enter your PIN to unlock the door</p>

        <div className={`status-banner ${status}`} role="status" aria-live="polite">
          {status === 'locked' && (
            <>
              <span aria-hidden="true">🔒</span>
              <span>Door is Locked</span>
            </>
          )}
          {status === 'unlocked' && (
            <>
              <span aria-hidden="true">🔓</span>
              <span>Door is Unlocked — Access Granted</span>
            </>
          )}
          {status === 'denied' && (
            <>
              <span aria-hidden="true">⛔</span>
              <span>Not Access — Access Denied</span>
            </>
          )}
        </div>

        <form className="pin-form" onSubmit={handleSubmit}>
          <div className="pin-field">
            <label htmlFor="pin-input" className="pin-label">
              Enter PIN
            </label>
            <input
              id="pin-input"
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              onChange={handlePinChange}
              placeholder="••••"
              disabled={status === 'unlocked'}
              className={`pin-input ${status === 'denied' ? 'denied' : ''}`}
              autoFocus
            />
          </div>

          <button
            type="submit"
            className={`unlock-button ${status === 'unlocked' ? 'lock-mode' : ''}`}
          >
            {status === 'unlocked' ? (
              <>
                <span aria-hidden="true">🔒</span>
                <span>Lock Door</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">🔓</span>
                <span>Unlock Door</span>
              </>
            )}
          </button>
        </form>
      </main>

      <footer className="footer-caption">
        <span aria-hidden="true">🔐</span>
        <span>Secure Access System</span>
      </footer>
    </div>
  )
}

export default App
