import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CodeEditor from './components/editor'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <CodeEditor 
        language="javascript"
        value={""}
        onChange={""}
      />
    </>
  )
}

export default App
