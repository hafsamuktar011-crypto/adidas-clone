import React, { Component } from 'react'
import  CR7  from '../components/img/CR7.jpg'
import bellingham from '../components/img/bellingham.jpg'


//defines state in the constructor
//display the state in the ui

export default class Card extends Component {

    state={
        image:null
    }

showCR7=()=>{
  this.setState({
    image:CR7
  })
}
showBellingham=()=>{
  this.setState({
    image:bellingham
  })
}
returnHome=()=>{
  this.setState({
    image:null
  })
}
  render() {
    return (
      <div>
        {this.state.image && (
           <img src={this.state.image} 
        alt="goat" 
        width={300} />
        )}
        
        <br />
        <h1>class based state</h1>
            <button onClick={this.showCR7}>CR7</button>
            <button onClick={this.showBellingham}>bellingham</button>
            <button onClick={this.returnHome}>home</button>
        
      </div>
    )
  }
}
