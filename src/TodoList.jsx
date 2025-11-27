import React, { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmed = task.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, trimmed]);
    setTask("");
  };

  const removeTask = (indexToRemove) => {
    setTasks((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div>
      <h2>Задание 3: Список задач</h2>
      <input
        type="text"
        placeholder="Новая задача"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={addTask}>Добавить</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} onClick={() => removeTask(index)}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
