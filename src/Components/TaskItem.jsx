import React from "react";
function TaskItem({taskName,deleteTask,CompleteTask,isCompleted}){
    return(
        <>
        <li className='task d-flex justify-content-between'>{taskName}
          <div className='task-buttons w-50 d-flex justify-content-end'>
            {
              !isCompleted && (
                <button className='btn btn-success btn-sm' onClick={()=>{CompleteTask(taskName)}}>Complete</button>
              )
            }
            
            <button className='btn btn-danger btn-sm' onClick={()=>{deleteTask(taskName)}}>Delete</button>
          </div>
        </li>
        </>
    )
}
export default TaskItem;