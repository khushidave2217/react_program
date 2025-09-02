import { Component } from "react";

class ClassComponentExample extends Component{
    constructor(){
        super()
        this.state={
            name:"khushi",
            age:21
        }
    }
    changeName=()=>{
       this.setState({
        name:"vandana"
       })
    }
    render(){
        return(
            <div>
                <h3>Name is =={this.state.name}</h3>
                 <h3>Age is =={this.state.age}</h3>
                 <button onClick={this.changeName}>Change Name</button>

            </div>
        )
    }
}