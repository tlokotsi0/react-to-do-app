import { TodoItem } from "./TodoItem"

export function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <ul className="list">
      {todos.length === 0 && "No Todos"}
      
      {todos.map(todo => {
        return (
          <TodoItem
            {...todo} // This neatly passes id, title, and completed as separate props
            key={todo.id} 
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        )
      })}
    </ul>
  )
}