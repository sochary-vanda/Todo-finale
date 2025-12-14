import { useState } from 'react';
import Todo from './components/Todo.jsx';
import Sidebar from './components/Sidebar.jsx';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([
    'work',
    'personal',
    'study',
    'random',
  ]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        category: selectedCategory,
      },
    ]);
    setNewTask('');
  }

  function addCategory(newCategory) {
    if (!newCategory.trim()) return;
    if (categories.includes(newCategory)) return;

    setCategories([...categories, newCategory]);
    setSelectedCategory(newCategory);
    setSidebarOpen(false);
  }

  const filteredTasks = selectedCategory
    ? tasks.filter(task => task.category === selectedCategory)
    : tasks;

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-5">

      {/* Add Todo - TOP */}
      <div className='min-w-[300px]]'>
        <div className="flex justify-center gap-2 mb-6">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
          className="w-auto h-12 rounded-xl bg-amber-400 text-black px-4 outline-none  ml-9 md:ml-45 md:max-w-[610px] w-full"
        />
        <button
          onClick={addTask}
          className="h-12 px-5 rounded bg-emerald-600 text-white w-auto"
        >
          Add
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white px-3 py-2 rounded"
      >
        ☰
      </button>
      </div>
      

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed  z-50
            top-0 h-full md:h-full 
            w-64 bg-gray-800 md:py-5 md:pb-6 
            transform transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0 rounded-3xl 
          `}
        >
          <Sidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setSidebarOpen(false);
            }}
            onAddCategory={addCategory}
            onClose={() => setSidebarOpen(false)}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 md:ml-64">
          <Todo tasks={filteredTasks} setTasks={setTasks} />
        </main>
      </div>

    </div>
  );
}

export default App;
