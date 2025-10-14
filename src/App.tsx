import { useState } from 'react';
import './App.css';

type Todo = {
  text: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  // タスク追加
  const addTodo = () => {
    if (input.trim() === '') return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput('');
  };

  // タスク削除
  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // 完了チェック
  const toggleTodo = (index: number) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="container">
      <h1 className="title">ToDoリスト</h1>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="タスクを入力"
          className="input"
        />
        <button onClick={addTodo} className="add-button">
          追加
        </button>
      </div>

      <ul className="list">
        {todos.map((todo, index) => (
          <li key={index} className="list-item">
            <span
              onClick={() => toggleTodo(index)}
              className={`todo-text ${todo.completed ? 'completed' : ''}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(index)}
              className="delete-button"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
