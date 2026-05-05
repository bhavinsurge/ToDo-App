import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, setTask, updateTask } from '../../store/taskSlice';
import { setMessage, setVisible } from '../../store/alertSlice';
import { RootState } from '../../store';

const TodoForm: React.FC = () => {
  const [text, setText] = useState('');
  const [invalid, setInvalid] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const task = useSelector((state: RootState) => state.tasks.task);
  const dispatch = useDispatch();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text || text === '') {
      setInvalid(true);
      if (inputRef.current) {
        inputRef.current.focus();
      }
      return;
    }

    let taskObj;
    let alertMessage = '';
    if (task) {
      taskObj = {
        ...task,
        title: text,
      };
      dispatch(updateTask(taskObj));
      alertMessage = 'Task has been updated successfully!';
    } else {
      taskObj = {
        title: text,
      };
      dispatch(addTask(taskObj));
      alertMessage = 'Task has been added successfully!';
    }
    dispatch(setTask(null));
    dispatch(setMessage(alertMessage));
    dispatch(setVisible(true));
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {invalid && <span>Please enter a task</span>}
      <button type="submit">{task ? 'Update Task' : 'Add Task'}</button>
    </form>
  );
};

export default TodoForm;