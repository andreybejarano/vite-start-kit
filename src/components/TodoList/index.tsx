
interface ITodoListProps {
    todos: string[];
    onDelete?: (name: string) => void
}

function TodoList(props: ITodoListProps) {
  const handleDelete = (name: string) => {
    props.onDelete?.(name);
  };

  return (
    <ul>
      {props.todos.map((todo, index) => <li key={index}>
        {todo} <button onClick={() => handleDelete(todo)}>Delete</button>
      </li>)}
    </ul>
  );
}

export default TodoList;