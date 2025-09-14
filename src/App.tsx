import { useState } from "react"
import "./App.css"
import InputField from "./components/InputField"

const App : React.FC = () =>  {
  const [ todo, setTodo ] = useState<string>("")

  return (
    <main className="app">
      <h1 className="heading">Taskify</h1>
      <InputField todo={todo} setTodo={setTodo} />
    </main>
  )
}

export default App
