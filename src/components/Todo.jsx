// Create a Todo component with the following features:

// Add new tasks
// Edit existing tasks
// Delete tasks
// Show a message when no tasks exist

import { useState } from "react"


const Todo = () => {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])



  const handleTodo = (e) => {
    e.preventDefault()

    if(todo.trim() === "")return

    setTodos([...todos, todo])
    setTodo("")
  }

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_,i)=> i!==index)
    
    setTodos(updatedTodos)

  }


  const handleEdit = (index) => {
    const updateTodo = prompt("Edit your todo", todos[index])

    if(updateTodo === null || updateTodo.trim() === "") return

    const updatedTodos = todos.map((item,i) => 
     i === index ? updateTodo : item
    )

    setTodos(updatedTodos)
  } 
  
  

  return(
     <div>
      <h2>TODO LIST</h2>
    <form onSubmit={handleTodo}>
       <input
          type="text"
          value={todo}
          placeholder="Enter your task"
          onChange={(e) => setTodo(e.target.value)}
       />

       <button type="submit">Add Task</button>

    </form>


     {todos.length===0 && <p>no tasks</p>}
    <ul>
       {todos.map((todo,index) => (
        <li key={index}>{todo}
        

        <button onClick={() => handleDelete(index)}>Delete</button>

        <button onClick = {() => handleEdit(index)}>Edit</button>
        </li>
       ))}
    </ul>
    </div>
  )
}


export default Todo