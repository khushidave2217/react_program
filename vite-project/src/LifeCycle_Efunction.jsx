import React, { useEffect, useState } from 'react'

const LifeCycle_Efunction = () => {
    const[count,setCount] = useState(10)
    useEffect(()=>{
        setTimeout(()=>{
            setCount(20)
        },3000)
    })
  return (
    <div>
        <h3>Count is ---{count}</h3>
    </div>
  )
}
export default LifeCycle_Efunction
