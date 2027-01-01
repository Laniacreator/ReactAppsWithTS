import './App.css'
import Greeting from './components/Greeting.tsx';
import Counter from './components/Counter.tsx';

function App() {
  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>My TypeScript Checkpoint</h1>
        <p>React Components & TypeScript Practice</p>
      </header>

      {/* Main content */}
      <main className="main-content">

        {/* Welcome section */}
        <section className="welcome">
          <h2>Welcome to my application!</h2>
          <p>
            This project demonstrates how to convert React
            components from JavaScript to TypeScript.
          </p>
        </section>

        {/* Components section */}
        <section className="components">

          <div className="card">
            <h2>Greeting Component</h2>
            <p>Practice with props and useState.</p>
            <Greeting name="Lania" age={24} />
          </div>

          <div className="card">
            <h2>Counter Component</h2>
            <p>Practice with class components and state.</p>
            <Counter />
          </div>

        </section>

        {/* Learning section */}
        <section className="learning">
          <h2>What I learned</h2>
          <ul>
            <li>TypeScript interfaces</li>
            <li>React props and state</li>
            <li>Functional components</li>
            <li>Class components</li>
            <li>Type annotations</li>
          </ul>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with React + TypeScript | 2027</p>
      </footer>

    </div>
  );
}

export default App;

     
  