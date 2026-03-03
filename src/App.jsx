import { useState } from 'react'
import './App.css'
import TaskItem from './Components/TaskItem'

function App() {
  const [newTask,setnewTask]=useState("");
  const [myTasks,setmyTasks]=useState(["Writing Notes","Reading Books","Attending an Event","Recording Video"]);
  const [completedTasks,setcompletedTasks]=useState([]);

  function handleInput(e){
    let newValue=e.target.value;
    setnewTask(newValue);
  }

  function addTask(){
    if(newTask.trim() === "") return;
    setmyTasks(prev=>[...prev,newTask])
    console.log(myTasks);
    setnewTask("")
  }

  function deleteTask(taskName){
    let afterDeletionTasks=myTasks.filter(x=>x!=taskName)
    setmyTasks(afterDeletionTasks);
  }

  function CompleteTask(taskName){
    let CompletedTask=myTasks.filter(x=>x==taskName)
    let afterFiltering=myTasks.filter(x=>x!=taskName)
    setmyTasks(afterFiltering);
    setcompletedTasks(prev=>[...prev,taskName])
     console.log("Completed Tasks: ", completedTasks)
  }
    // separate functions for completed tasks.
  function deleteCompletedTask(taskName){
         setcompletedTasks(prev => prev.filter(x => x !== taskName));
      }

  return (
    <div className='main-body d-flex justify-content-center align-items-center'>
      <div className='todo-list-mainDiv '>
    <h3 className='todoheading'>Tarun Todo List</h3>
    <div>
      <div className='todo-task-input-div'>
        <div className="form-floating w-75">
          <input type="text" className="form-control" id="floatingInput" placeholder="Todo-task"onChange={(e)=>{
            handleInput(e);
          }} value={newTask}/>
          <label htmlFor="floatingInput">Todo task</label>
        </div>
        <button className='btn btn-primary' id='add-button' onClick={()=>{addTask()}}>+</button>
      </div>
      <h5 className='text-center'>To Be Completed</h5>
      <ul className='tasks-list'>
        {
          myTasks.map((task,index)=>
            <TaskItem taskName={task} key={index} deleteTask={deleteTask} CompleteTask={CompleteTask} isCompleted={false}/>
          )
        }
        
      </ul>
      <hr />
      <hr />
      <br />
      <h5 className='text-center'> Completed Tasks</h5>
      <ul className='tasks-list'>
        {
          completedTasks.map((task,index)=>
            <TaskItem taskName={task} key={index} deleteTask={deleteTask} CompleteTask={CompleteTask} deleteTask={deleteCompletedTask} isCompleted={true}/>
          )
        }
        
      </ul>
    </div>
      </div>
    </div>
  )
}

export default App
