import { useState } from 'react';

export default function Todo({ tasks, setTasks }) {
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditingText(task.text);
  }

  function saveEdit(id) {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, text: editingText } : task
      )
    );
    setEditingId(null);
    setEditingText('');
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingText('');
  }

  return (
    <ul className="flex flex-col  ">
      {tasks.map(task => (
        <li
          key={task.id}
          className="text-white p-3 mb-3 bg-gray-700 rounded-xl max-w-[290px] ml-9 md:ml-43 md:max-w-[700px] w-full"

        >
          <div className="flex justify-between items-center">
            {editingId === task.id ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="flex-1 mr-3 px-2 py-1 rounded text-black"
              />
            ) : (
              <div>{task.text}</div>
            )}

            <div className="flex gap-x-2">
              {editingId === task.id ? (
                <>
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="bg-green-500 px-2 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-500 px-2 rounded"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEdit(task)}
                    className="bg-blue-500 px-2 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-400 px-2 rounded"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
