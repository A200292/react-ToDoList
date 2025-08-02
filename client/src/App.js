import { useState, useEffect } from "react";
import axios from "axios";

//  HTTP client for the browser and Node.js.
//You use it to send GET, POST, PUT,
//  PATCH, and DELETE requests to servers or APIs.
import './App.css';
import Item from "./components/Item";


function App() {
  const [text, setText] = useState("");
  const [ todo, setTodo] = useState([]);
  const [isUpdating,  setUpdating] = useState("");
//useEffect is a React Hook 
// that lets you perform side effects
//  in functional components — like fetching data, 
// updating the DOM, setting up timers, etc.

 const fetchTodos = () => {// to avoid dublicate submistions
    axios
      .get('http://localhost:5000/get-todo')
      .then(res => setTodo(res.data))
      .catch(err => console.log(err));
  };


useEffect(() => {
  fetchTodos();
}, []);




const addupdateToDo = () => {
  if (!text.trim()) return; // prevent empty todos

   if (isUpdating === "")//if not updating
   {
    axios
    .post('http://localhost:5000/save-todo', {text})
    .then((res) => {
    console.log(res.data);
    setText("");
     fetchTodos();
  }
)
   
.catch((err) => console.log(err));
   }else
   {
    axios
    .post("http://localhost:5000/update-todo", {
      _id: isUpdating,
      text,
      
    })
    .then((res) => {
    console.log(res.data);
    setText("");
    setUpdating("");
     fetchTodos();
  })// reset every thing w braj3on 3l initial state
  .catch((err) => console.log(err));
}
};


const deleteTodo = (_id) => {
  axios
    .post("http://localhost:5000/delete-todo", { _id })
    .then((res) => {
      console.log(res.data);
      fetchTodos(); // Now it waits until deletion is done
    })
    .catch((err) => console.log("Delete error:", err));
};

const updatetodo = (id , text)=> {
  setUpdating(id);
  setText(text);
 fetchTodos();
//to update using id w write text based on id

};
//we finish functions we want to use
return(
  <div className="App">
<div className="container">
  <div className="title">
    <h1>
     TODOLIST
    </h1>
  </div>
  <div className="Top">
    <input id="in"
     type="text"
     placeholder="write your todo..." 
     value={text} 
     onChange={(e) => setText(e.target.value)}/>
    
    <button className="add" onClick={addupdateToDo}>
      {isUpdating ? "Update" : "Add"}
 
    </button>
         
  </div>
  <div className="list">
    {todo.map((item)=> (
    <Item
    key={item._id}
    text={item.text}
    remove={() => deleteTodo(item._id)}
    update={()=> updatetodo(item._id,item.text)}
    />

)) }
    
  </div>
</div>
  </div>
);
}

///*if updating btkoun mktb 3l button update else Add
 export default App;
