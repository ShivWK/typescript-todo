import { useState } from "react"
import "./App.css"
import InputField from "./components/InputField"
import type { Todo } from "./utils/model";
import type { FormEvent } from "./utils/types";
import TodoList from "./components/TodoList";

const App: React.FC = () => {
  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setTodos((prv: Todo[]) => [
      ...prv,
      { id: Date.now(), todo, isDone: false }
    ])

    setTodo("");
  }

  return (
    <main className="app">
      <h1 className="heading">Taskify</h1>
      <InputField todo={todo} setTodo={setTodo} handleSubmit={handleAdd} />
      <TodoList todos={todos} setTodos={setTodos} />
    </main>
  )
}

export default App
