import React, { useEffect, useState } from 'react'

 const LifeCycleFunction = () => {
    const[count,setCount] = useState(10)
    useEffect(()=>{
        setTimeout(()=>{
            setCount(15)
        },3000)
    // } for single dependency,[] single time run thai jase )
      })
  return (
    <div>
        <h3>Count is ---{count}</h3>
    </div>
  )
}
export default LifeCycleFunction
