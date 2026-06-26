import React,{useState} from 'react';
import './App.css';


function App() {
  
  const [newtask,updatetask]=useState("");
  const [tasks,settask]=useState([]);

  function handleInputChange(e){
    updatetask(e.target.value);
  }

   function addTask(){
       if(newtask.trim()!==" "){
         settask([...tasks,newtask]);
         updatetask(" ");
       }
  }

  function deleteTask(index){
      const deletetask=tasks.filter((_,i)=>i!==index);
      settask(deletetask);
  }

  function moveTaskUp(index){
    if(index>0){
      const updatetask=[...tasks];
    [updatetask[index],updatetask[index-1]]=[updatetask[index-1],updatetask[index]];
    settask(updatetask);
    }
    
  }

  function moveTaskDown(index){
    if(index<tasks.length-1){
      const updatetask=[...tasks];
    [updatetask[index],updatetask[index-1]]=[updatetask[index-1],updatetask[index]];
    settask(updatetask);
    }
    
  }



  return (
    <div className="App">
      <h2>TO-DO LIST</h2>
      <input type="text" placeholder="Enter a task..." value={newtask} onChange={handleInputChange}></input>
      <button onClick={addTask}>ADD</button>
      
      <p>Live Typing:{newtask}</p>
      <ol>
        {
          tasks.map((task,index)=>(
          <li key={index}>{task}
          <button onClick={()=>deleteTask(index)}>DELETE</button>
          <button onClick={()=>moveTaskUp(index)}>👆</button>
          <button onClick={()=>moveTaskDown(index)}>👇</button>
          </li>
        ))
        }
      </ol>
    </div>
  );
}

export default App;
