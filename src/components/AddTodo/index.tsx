import { useState } from 'react';

interface ITodoListProps {
    onAdd: (name: string) => void
}

function AddTodo(props: ITodoListProps) {
  const [name, setName] = useState('');

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleAdd = () => {
    props.onAdd(name);
    setName('');
  };

  return(
    <div>
      <input type="text" onChange={handleOnChange} value={name}/>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTodo;