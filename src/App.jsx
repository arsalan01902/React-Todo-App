import AppName from "./Folder/AppName";
import ToDoItem1 from "./Folder/ToDoItem1";
import ToDoItem2 from "./Folder/ToDoItem2";
import AddToDo from "./Folder/AddtoDo";
import "./Folder/App.css";
function App() {
  return (
    <center className="todo-container">
      <AppName></AppName>
      <AddToDo></AddToDo>
      <div className="items-container">
        <ToDoItem1></ToDoItem1>
        <ToDoItem2></ToDoItem2>
      </div>
    </center>
  );
}

export default App;
