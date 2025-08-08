import { useEffect, useState } from 'react';
import './App.css';
import axios from "axios";
import EditModal from './editModal';

function App() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [allTask, setAllTask] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [singleTask, setSingleTask] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/data/get");
      setAllTask(res?.data?.tasks);
    } catch (error) {
      console.error("Failed to get data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteHandler = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/data/delete/${id}`);
      setAllTask(prev => prev.filter(task => task._id !== id));
      alert("Task deleted successfully");
    } catch (error) {
      console.log("Failed while deleting the task", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:8000/api/data/add`, { title, description });
      setAllTask(prev => [...prev, res?.data?.task]);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error("Error adding data:", error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      
    
      <div className="bg-white w-full max-w-2xl rounded-lg shadow p-5 space-y-4 border border-gray-200">
        <h1 className="text-xl font-bold text-gray-800 text-center">Your Tasks</h1>


        {allTask.length > 0 && (
          <div className="flex justify-between mb-2">
            <button
              onClick={() => {
                document.getElementById("taskScroll").scrollBy({ top: -100, behavior: "smooth" });
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm"
            >
              ↑ Scroll Up
            </button>
            <button
              onClick={() => {
                document.getElementById("taskScroll").scrollBy({ top: 100, behavior: "smooth" });
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm"
            >
              ↓ Scroll Down
            </button>
          </div>
        )}

        <div
          id="taskScroll"
          className="max-h-80 overflow-y-auto pr-2"
          style={{ scrollBehavior: "smooth" }}
        >
          {allTask.length === 0 ? (
            <p className="text-center text-gray-500 text-sm">No tasks available. Add one below!</p>
          ) : (
            allTask.map((task) => (
              <div key={task._id} className="bg-gray-50 border border-gray-200 rounded p-3 mb-3">
                <h2 className="text-base font-semibold text-gray-800">{task?.title}</h2>
                <p className="text-gray-600 text-sm">{task?.description}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => deleteHandler(task._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      setSingleTask(task);
                      setIsOpen(true);
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Task */}
      <div className="bg-white rounded-lg shadow p-5 w-full max-w-2xl mt-6 border border-gray-200">
        <h1 className="text-lg font-bold text-gray-800 text-center mb-4">Add Task</h1>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-gray-700 text-sm mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-300"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded font-medium text-sm"
          >
            Add Task
          </button>
        </form>
      </div>

      {isOpen && (
        <EditModal
          task={singleTask}
          onClose={() => setIsOpen(false)}
          refreshData={fetchData}
        />
      )}
    </div>
  );
}

export default App;
