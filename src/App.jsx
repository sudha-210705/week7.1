import "./App.css"
import StateDemo from "./components/StateDemo";
import FormDemo from "./components/FormDemo";
import TaskManager from "./components/TaskManager";
function App(){
  //state(optional)


  //return a react element(mandatory)
  return(
    <div className="text-center border-2 p-10 bg-gray-200">
      <h2 className="text-5xl text-blue-500"> </h2>
  
      <TaskManager/>
    </div>
  )

  }



export default App;