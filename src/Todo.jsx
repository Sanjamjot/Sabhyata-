import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import styles from './Todo.module.css'; // Import the CSS module
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyD9FzSHQEDi5iVQGlwPuVU2gwt3UBqL1Ck");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export default function Todo() {
  const [query, setQuery] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const prompt = `Generate a travel to-do list for visiting ${query}, format it as bullet points or a numbered list.`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = await response.text();

      const taskList = text
        .split(/[\n•-]/)
        .map((task) => task.trim())
        .filter((task) => task)
        .map((task) => ({ text: task, completed: false })); 
      setTasks(taskList);
    } catch (error) {
      console.error("Error generating the to-do list:", error);
    }
  };

  const toggleTaskCompletion = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className={`container mt-4 ${styles.todoContainer}`}>
      <div className={`input-group mb-3 ${styles.inputGroup}`}>
        <input
          type="text"
          className={`form-control ${styles.formControl}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a place"
        />
        {/* Button with danger class */}
        <button className={`btn btn-danger ${styles.generateButton}`} onClick={handleSubmit}>
          Generate To-Do List
        </button>
      </div>

      <ul className={`list-group ${styles.listGroup}`}>
        {tasks.map((task, index) => (
          <li key={index} className={`list-group-item d-flex align-items-center ${styles.listItem}`}>
            <input
              type="checkbox"
              className={`form-check-input me-2 ${styles.checkbox}`}
              checked={task.completed}
              onChange={() => toggleTaskCompletion(index)}
            />
            <span className={task.completed ? `${styles.taskText} ${styles.completed}` : styles.taskText}>
              {task.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
