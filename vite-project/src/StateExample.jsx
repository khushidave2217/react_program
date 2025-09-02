import { useState } from "react"

 const StateExample = () => {
    const [name,setName] = useState("Khushi2217")
     const [age,setAge] = useState(21)
     const setNewName = ()=>{
        setName("jayshi")
     }
  return (
    <div>
        <h3>Name is --{name}</h3>
        <h3>Age is --{age}</h3>
        {/* 1 onclcik function */}
        <button onClick={setNewName}>Change Name</button>
        {/*2 inline onclick */}
        <button onClick={()=>setAge(24)}>Change Age</button>
    </div>
  )
}
export default StateExample
