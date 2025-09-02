import React, { useState } from 'react'

const State_p = () => {
    const[name,setName] = useState("khushi")
    const[age,setAge] = useState(21)
    const setNewName=()=>{
        setName("vandu")
    }

  return (
    <div>
        <h3>Name is =={name}</h3>
         <h3>Age is =={age}</h3>
         <button onClick={setNewName}>Change Name</button>
          <button onClick={()=>setAge(30)}>Change Age</button>
    </div>
  )
}
export default State_p
