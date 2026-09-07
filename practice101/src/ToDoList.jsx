import { useState, useEffect } from "react"
function ToDoList(){

const[tasks, setTasks] = useState(()=>{
    const saved = sessionStorage.getItem("tasks");
    return saved ? JSON.parse(saved):[]
})
const[newTask, setNewTask]=useState("")

useEffect(()=>{
    sessionStorage.setItem("tasks", JSON.stringify(tasks))
}, [tasks])

function addTask(){
if(newTask.trim() !== ""){
    setTasks(t=>[...t, newTask]);
    setNewTask("");
}
}
function removeTask(index){
const updatedTask= tasks.filter((_,i)=> i !== index)

setTasks(updatedTask)
}
function moveUp(index){
    if(index > 0){
        const updatedTasks=[...tasks];
        [updatedTasks[index], updatedTasks[index-1]]=[ updatedTasks[index-1], updatedTasks[index]];
        setTasks(updatedTasks)
    }
}
function moveDown(index){
      if(index < tasks.length - 1){
        const updatedTasks=[...tasks];
        [updatedTasks[index], updatedTasks[index + 1]]=[ updatedTasks[index + 1], updatedTasks[index]];
        setTasks(updatedTasks)
    }
}
const handleTaskChange= (event)=>{
setNewTask(event.target.value)
}

return(
    <div className="toDoList">
        <h1>Mr Barry == List</h1>
        <div>
            <input type="text" placeholder="Enter task here..."  value={newTask} onChange={handleTaskChange} />
            <button className="addButton" onClick={addTask}>Add</button>
            <ol>
                {tasks.map((task, index)=><li key={index}>
                        <span className="text">{task}  </span> 
                    <button className="deleteButton" onClick={()=>removeTask(index)}>Delete</button>
                    <button className="upButton" onClick={()=>moveUp(index)}>⬆️</button>
                    <button className="downButton" onClick={()=>moveDown(index)}>⬇️</button>
                    </li>
                )}
            </ol>
        </div>
    </div>
)

}
export default ToDoList