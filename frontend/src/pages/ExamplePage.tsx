import { useEffect, useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Link } from 'react-router-dom'

export default function ExamplePage() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((previousSeconds) => previousSeconds + 1)
    }, 1000)

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  return (
    <main className="app-shell">
      <div className="card">
        <h1>useState + useEffect Example</h1>
        <p>
          <strong>useState:</strong> stores name, count, and seconds.
          <br />
          <strong>useEffect:</strong> updates document title when count changes,
          and runs a timer with cleanup.
        </p>

        <div className="form-row">
          <InputText
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
          />
          <Button
            label={name ? `Hello, ${name}` : 'Say Hello'}
            icon="pi pi-send"
          />
        </div>

        <p>Counter value: {count}</p>
        <div className="form-row">
          <Button
            label="Increase Count"
            icon="pi pi-plus"
            onClick={() => setCount((previousCount) => previousCount + 1)}
          />
          <Button
            label="Reset Count"
            icon="pi pi-refresh"
            severity="secondary"
            onClick={() => setCount(0)}
          />
        </div>

        <p>Seconds on page: {seconds}</p>
        <Link to="/" className="link-reset">
          <Button
            label="Back to Home"
            icon="pi pi-home"
            severity="secondary"
          />
        </Link>
      </div>
    </main>
  )
}
