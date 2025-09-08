import './Counter.css';
import { useState } from 'react';

const Counter = () => {
  const [theme, setTheme] = useState('light');
  // console.log(useState('light'))
  const [number, setNumber] = useState(0)

  const handleToggle = () => setTheme(t => t === 'light' ? 'dark' : 'light') //previous theme = t

  return (
    <div className={`state ${theme}`}>
      <h1>UseState Component</h1>
      
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>

      <button onClick={handleToggle}>Toggle Theme</button>
      <h2>{number}</h2>
      <button onClick={() => setNumber(n => n+1)}>
        Increment
      </button>
      <button onClick={() => setNumber(n => n-1)}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;
