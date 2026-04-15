import { Button } from 'primereact/button'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="card">
        <h1>React + TypeScript + PrimeReact</h1>
        <p>
          Main page restored. Open the hook demo route to see a complete
          `useState` and `useEffect` example.
        </p>
        <Link to="/example" className="link-reset">
          <Button label="Open /example" icon="pi pi-arrow-right" />
        </Link>
      </div>
    </main>
  )
}
