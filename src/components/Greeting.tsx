
import React from 'react';

// Step 1: Define the type of the props
// The component receives one prop called name, which must be a string.
interface GreetingProps {
  name: string;
  age?: number;
}

// Step 2: Define the component and specify its props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
    const[age, setAge] = React.useState<number>(10);

  // Step 3: Return the JSX
  return <div>Hello, je suis {name} et j'ai {age}ans!</div>;
};

// Step 4: Export the component
export default Greeting;
