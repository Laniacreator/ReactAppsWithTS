import './App.css'
import Greeting from './components/Greeting.tsx';
import Counter from './components/Counter.tsx';

function App() {
  return (
    <div>
      <Greeting name="Lania" />
      <Counter />
    </div>
  );
}

export default App;