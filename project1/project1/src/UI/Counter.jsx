import React, { Component } from "react";

export default class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  // Runs after the component is mounted
  componentDidMount() {
    console.log("Component has mounted!");
  }

  // Runs after every update
  componentDidUpdate() {
    console.log("Component has updated!");
  }

  // Runs before the component is removed
  componentWillUnmount() {
    console.log("Component is about to unmount!");



  }

  increaseCount = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <br />
        <br />
        <h2>react life cycle</h2>

        <h2>Count: {this.state.count}</h2>
        <button onClick={this.increaseCount}>
          Increase
        </button>
       
      </div>
    );
  }
}