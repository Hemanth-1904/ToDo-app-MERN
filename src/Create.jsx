import React from "react";
import axios from "axios";

function ComponentName() {
  const [task, setTask] = React.useState()
  const handleAdd = () => {
    axios.post("http://localhost:3001/add", {task : task})
    .then(result => {
      location.reload();
    })
    .catch(err => console.log(err)) 
    }
  return (
    <div class="create_form">
        <input type="text"  placeholder="Enter the task" onChange={(e) => setTask(e.target.value)}/>
        <button type="button" onClick={handleAdd}> Add</button>
    </div>
  );
}

export default ComponentName;
