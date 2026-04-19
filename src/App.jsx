import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <main>
        <h1>React Setup Ready</h1>
        <p>Edit <code>src/App.jsx</code> and save to reload.</p>
        <button onClick={() => setCount((c) => c + 1)}>
          count is {count}
        </button>
      </main>
    </div>
  )
}

export default App
