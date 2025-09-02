import React, { Component } from 'react'

class LifeCycle_EClass extends Component {
  constructor(){
    console.log('constructor is calling---')
    super()
    this.state={
      count:10
    }
  }

  componentDidMount(){
    console.log('componentdidmount is calling---')
    setTimeout(() => {
      this.setState({
        count:35
      })
    },3000);
  }
  static getDerivedStateFromProp(prevprops,prevstate){
    console.log('getderviedstatefromprops is calling---')
    console.log('prev state is')
    console.log(prev)
    return null
  }
  shouldComponentUpdate(){
    console.log('shouldcomponentupdate is calling---')
    return true
  }
  getSnapshotBeforeUpdate(pr,st){
    console.log('getsnapshotbeforeupdate is calling---')
    console.log(st)
    return null
  }
  componentDidUpdate(){
    console.log('componentdidupdate is calling---')
  }
  render() {
    console.log('render is calling---')
    return (
      <div>
        <h3>Lifecycle of React</h3>
        <h4>count is ---{this.state.count}</h4>
      </div>
    )
  }
}
export default LifeCycle_EClass

