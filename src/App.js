import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import axios from "axios";


function App() {
  const [list,setList]=useState([]);

  const fetchData=async ()=>{
    try {
      const response= await axios.get("https://jsonplaceholder.typicode.com/users");
      setList(response.data ?? []);
      console.log(response);
    } catch (error){
      console.error("loi khi fetch data", error);
    };
    
  }
  useEffect(()=>{
    fetchData();
  },[]);
  return (
    <div className="App">
      {list.map((username)=>(
        <UserCard key={username.id} username={username} />
      ))}
    </div>
  );
}

export default App;
