import { useState } from 'react';
import './App.css';
import AddTodo from './components/AddTodo';
import Footer from './components/Footer';
import Header from './components/Header';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState<string[]>(['Todo 1', 'Todo 2', 'Todo 3']);

  const handleAdd = (name: string) => {
    setTodos([...todos, name]);
  };

  const handleDelete = (name: string) => {
    const newTodos = todos.filter((todo) => todo !== name);
    setTodos(newTodos);
  };

  return (
    <>
      <Header title='Pruebas 1' />
      <main className='main-root'>
        <TodoList todos={todos} onDelete={handleDelete} />
        <AddTodo onAdd={handleAdd} />
      </main>
      <Footer />
    </>
  );
}

export default App;
