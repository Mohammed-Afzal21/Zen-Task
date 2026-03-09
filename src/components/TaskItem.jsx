import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import delete_icon from '../assets/delete.png'

const TaskItem = ({ text, id, isComplete, deleteTask, toggle }) => {
  return (
    <div className='task-item'>
      <div onClick={() => toggle(id)} className='task-text'>
        <img src={isComplete ? tick : not_tick} alt="status" />
        <span className={isComplete ? 'done' : ''}>{text}</span>
      </div>
      <img src={delete_icon} onClick={() => deleteTask(id)} className='delete-icon' />
    </div>
  )
}

export default TaskItem
