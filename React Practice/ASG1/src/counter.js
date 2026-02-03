import React from "react";

class Counter extends React.Component {
  constructor() {
    super();
    this.state = { value: 0 };
  }

  increment() {
    this.setState({ value: this.state.value + 1 });
  }

  decrement() {
    this.setState({ value: this.state.value - 1 });
  }

  resetValue = () => {
    this.setState({ value: 0 });
  };

  render() {
    return (
      <div>
        <h2>Counter</h2>
        <p>Value: {this.state.value}</p>
        <div>
          <button onClick={() => this.increment()}>Add</button>
          <button onClick={() => this.decrement()}>Sub</button>
          <button onClick={() => this.resetValue()}>Reset</button>
        </div>
      </div>
    );
  }
}

export default Counter;
