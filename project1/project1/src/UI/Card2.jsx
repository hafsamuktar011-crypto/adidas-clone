import React, { Component } from 'react'
import CR7 from "../components/img/CR7.jpg"
import bellingham from "../components/img/bellingham.jpg"




export default class Card2 extends Component {
    constructor(props){
        super(props)
        //initalize state from props
        this.state={
            player:props.player,          
            img:props.initialImg
        }
    }
    //create new state of property
    showCR7=()=>{
        this.setState({
      player:"Cristiano Ronaldo",
      img:CR7
        })
    }
 showBellingham=()=>{
    this.setState({
        player:"jude bellingham",
        img:bellingham,
    })
 }
 retrunhome=()=>{
this.setState((state)=>{
    return {player:state.player.null,
        img:state.img.null
    }
})
 }
  render() {
    return (
      <div>
        <br /> <br />
        <h1>class based props</h1>
        <h2>Original props:{this.props.player}</h2>
        <h2>current state:{this.state.player}</h2>
        <img src={this.state.img}
         alt={this.state.player}
         width="200" />
<br />
<button onClick={this.showCR7}>CR7</button>
<button onClick={this.showBellingham}>bellingham</button>
<button onClick={this.retrunhome}>home</button>
 
      </div>
    )
  }
}
