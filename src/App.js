import logo from './logo.svg';
import './App.css';

function App() {
  return ( //return the JSX that defines the structure & content of the component
    <div className="App">  //this is a JSX element that represents a div element with class name "App"
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
