import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState("")

  const addTask = () => {
    if (!input.trim()) return
    setTasks([...tasks, { id: Date.now(), text: input, done: false }])
    setInput("")
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{
            scaleY: 2,
            backgroundColor:"#FFF0CE",
            borderRadius:40
          }}
          className="text-2xl font-bold mb-4"
        >🎯 Task List</motion.h1>

        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded-lg p-2"
            placeholder="Enter a task..."
          />
          <motion.button
            // Both properties are now inside a single object
            initial={{
              backgroundColor: 'var(--fristbtn-bg)',
              opacity: 0
            }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1, transition: { duration: 1 }, }}
            onClick={addTask}
            className="px-4 py-2 text-black rounded-lg"
          >
            Add
          </motion.button>
        </div>

        <ul className="space-y-2">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.li
                key={task.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  backgroundColor: task.done ? "#bbf7d0" : "#f1f5f9",
                }}
                exit={{ opacity: 0, x: 50 ,backgroundColor: '#E62727' }}
                transition={{ duration: 0.5 }}
               
                className="flex justify-between items-center p-3 rounded-lg"
              >
                <motion.span
                initial={{opacity:0}}
                animate={{opacity:1}}
                 whileHover={{
                  scale:1.6,
                  fontWeight:700
                }}
                  onClick={() => toggleTask(task.id)}
                  className={`cursor-pointer ${task.done ? "line-through text-gray-500" : ""
                    }`}
                >
                  {task.text}
                </motion.span>
                <motion.button
                  onClick={() => removeTask(task.id)}
                  className="text-red-500 hover:text-red-700"
                  whileHover={{
                    scale:1.8
                  }}
                 
                >
                  ✖
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  )
}
