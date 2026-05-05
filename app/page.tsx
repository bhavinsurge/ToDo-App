import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/todoform/Todoform"
import Tabs from "./components/tabs/Tabs";
import TodoList from "./components/todolist/Todolist"
import Alert from "./components/alert/Alert";

function App() {
  return (
    <div className="container">
      <div className="app_title">Todo App</div>
      <Alert />
      <TodoForm />
      <Tabs />
      <TodoList />
    </div>
  );
}

export default App;
