
import React, { Component, type JSX } from 'react';

// Step 1: Define the props type
// This component does not receive any props.
interface CounterProps {}

// Step 2: Define the state type
// count must always be a number.
interface CounterState {
  count: number;
}

// Step 3: Create the Counter class
// Pass the props and state types to Component.
class Counter extends Component<CounterProps, CounterState> {

  // Step 4: Initialize the state
  state: CounterState = {
    count: 0
  };

  // Step 5: Create the increment method
  // Increase count by 1 when the button is clicked.
  increment = (): void => {
    this.setState({
      count: this.state.count + 1
    });
  };

  // Step 6: Render the component
  render() : JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

// Step 7: Export the component
export default Counter;
