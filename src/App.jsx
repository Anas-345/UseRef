import { useRef, useState } from "react"

function App() {
const [name, setName] = useState('')
const focusingInput = useRef()

  return <>
  <input ref={focusingInput} type="text" onChange={e => setName(e.target.value)}/>
  <button onClick={() => {focusingInput.current.focus()}}>Focus</button>
  <div>My name is {name}</div>
  </>
}

export default App