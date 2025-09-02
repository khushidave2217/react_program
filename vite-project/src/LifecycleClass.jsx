import React, { Component } from 'react'

 class LifecycleClass extends Component {
    constructor(){
        console.log('constructor calling....')
        super()
        this.state={
            count:10
        }
    }
    componentDidMount(){
        console.log('conponentDidMount calling---')
        setTimeout(()=>{
             this.setState({
            count:15
        })
        },3000)
       
    }
    static getDerivedStateFromProps(prevProps,prevState){
    console.log('getDerivedStateFromPops')
    console.log('prev state is ')
    console.log(prev)
    return null
}

shouldComponentUpdate(){
    console.log('shouldComponentUpdate called---')
    return true
}
getSnapshotBeforeUpdate(pr,st){
    console.log('getSnapshotBeforeUpdate calling--- ')
    console.log(st)
    return null
}
componentDidUpdate(){
    console.log('finally component updated--')
}
  render() {
    console.log('render calling...')
    return (
      <div>
        <h3>LifeCycle Of ReactJs</h3>
        <h4>Count is --{this.state.count}</h4>
      </div>
    )
  }
}
export default LifecycleClass
