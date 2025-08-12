import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ExpensesList from './components/ExpenseList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>My Django Splitwise App</h1>
        <ExpensesList />
      </div>
    </>
  )
}

export default App
