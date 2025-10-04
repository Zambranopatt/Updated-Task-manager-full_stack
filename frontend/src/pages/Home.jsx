import axios from "axios";
import { useState, useEffect, useRef } from "react";

const Home = () => {
  const inputRef = useRef();
  const [tasks, setTask] = useState([]);
  const [input, setInput] = useState({
    task: "",
    date: "",
    priority: "",
    status: "",
  });

  const taskFormat = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  };

  const fetchApi = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/crud/tasks");
      setTask(response.data.data); //naka wrapper sa backend
    } catch (error) {
      console.error(error.message);
    }
  };
  useEffect(() => {
    fetchApi();
  }, []);
  const removeTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/crud/tasks/${id}`);
      setTask((prevTask) => prevTask.filter((task) => task._id !== id));
    } catch (error) {
      console.error(error.message);
    }
  };
  const createTask = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/crud/tasks",
        input
      );
      console.log(response.data);
      fetchApi();
    } catch (error) {
      console.log(error.message);
    }
  };
  const editTask = async (id) => {
    const renameTask = prompt("Enter  first  task");
    if (!renameTask) {
      return;
    }
    const updatedTask = { task: renameTask };
    try {
      await axios.patch(
        `http://localhost:5000/api/crud/tasks/${id}`,
        updatedTask
      );

      setTask((prev) =>
        prev.map((el) => (el._id === id ? { ...el, ...updatedTask } : el))
      );
    } catch (error) {
      console.error(error.message);
      11;
    }
  };
  return (
    <section className="flex">
      <main className="flex-3">
        <h1 className="text-2xl tracking-wide">Tasks</h1>
        <div className="flex flex-wrap gap-5">
          {tasks.length > 0 ? (
            tasks.map((el) => (
              <div
                key={el._id}
                className="p-2 min-h-[180px] w-[180px] bg-white shadow-md rounded-lg hover:scale-105 transition duration-300 space-y-3"
              >
                <h1 className="text-lg font-medium tracking-wide">{el.task}</h1>
                <h2 className="text-sm">{el.date}</h2>
                <p>Priority: {el.priority}</p>
                <p>Status: {el.status}</p>
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => removeTask(el._id)}
                    className="text-white hover:bg-green-500 cursor-pointer  bg-green-400 p-1 rounded-md w-15"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => editTask(el._id)}
                    className="p-1 bg-black text-white rounded-md w-15 hover:bg-gray-900 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No task yet</p>
          )}
        </div>
      </main>
      <aside className="flex-1 flex items-center justify-center pt-10">
        <form
          onSubmit={createTask}
          className="p-5 bg-white h-[500px] flex flex-col justify-between w-[300px] rounded-md shadow-lg"
        >
          <h1 className="text-2xl text-center">Add Task</h1>
          <div className="flex flex-col">
            <label htmlFor="">Task</label>
            <input
              ref={inputRef}
              type="text"
              className="bg-gray-100 p-1 rounded-md"
              value={input.task}
              onChange={(e) =>
                setInput((i) => ({ ...i, task: taskFormat(e.target.value) }))
              }
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              value={input.date}
              onChange={(e) =>
                setInput((i) => ({ ...i, date: e.target.value }))
              }
            />
          </div>
          <div>
            <select
              value={input.priority}
              onChange={(e) =>
                setInput((i) => ({ ...i, priority: e.target.value }))
              }
            >
              <option>Set Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <select
              value={input.status}
              onChange={(e) =>
                setInput((i) => ({ ...i, status: e.target.value }))
              }
            >
              <option>Status</option>
              <option value="Pending">Pending</option>
              <option value="In-progress">In-progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <button className="text-white bg-black cursor-pointer p-1 rounded-md tracking-wide hover:bg-gray-900">
            Create
          </button>
        </form>
      </aside>
    </section>
  );
};

export default Home;
