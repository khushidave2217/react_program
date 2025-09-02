import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PropsExample from './PropsExample'
import StateExample from './StateExample'
import Props_P from './Props_P'
import ClassComponentExample from './ClassComponentExample'
import State_p from './State_p'
import LifecycleClass from './LifecycleClass'
import LifeCycleFunction from './LifeCycleFunction'
import LifeCycle_EClass from './LifeCycle_EClass'

function App() {
  let name = "khushi"
  let age = 20
  let salary = 25000
    return (
      <>
      <div>
        <h3>Vite Project Called..</h3>
        {/* <PropsExample myname={name} myage={age}/>
        <StateExample />
        <Props_P  mysalary={salary}/> */}

        {/* <ClassComponentExample /> */}
        {/* <State_p /> */}
        {/* <LifecycleClass />  */}
        {/* <LifeCycleFunction /> */}
        <LifeCycle_EClass />

        
      </div>
      </>
    )
}

export default App
