import Header from "./My components/Header"
import Todos from "./My components/Todos";

function App() {
  let todos = [
    {
      sno : 1 ,
      title : "Go to the market" , 
      desc : "you need to go to the market to get this job done1"
    },
    {
      sno : 2 ,
      title : "Go to the mall" , 
      desc : "you need to go to the market to get this job done2"
    },
    {
      sno : 3 ,
      title : "Go to the ghat" , 
      desc : "you need to go to the market to get this job done3"
    }
  ]
  return (
    <>
    <Header title = "MytodosList"  searchBar = {true} />
    <Todos todos = {todos} />
    </>   
  );
  
}

export default App;